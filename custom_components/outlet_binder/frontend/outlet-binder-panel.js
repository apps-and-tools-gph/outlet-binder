//#region node_modules/@lit/reactive-element/css-tag.js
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
})(e) : e, { is: l, defineProperty: u, getOwnPropertyDescriptor: d, getOwnPropertyNames: f, getOwnPropertySymbols: ee, getPrototypeOf: te } = Object, ne = globalThis, re = ne.trustedTypes, ie = re ? re.emptyScript : "", ae = ne.reactiveElementPolyfillSupport, p = (e, t) => e, oe = {
	toAttribute(e, t) {
		switch (t) {
			case Boolean:
				e = e ? ie : null;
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
}, se = (e, t) => !l(e, t), ce = {
	attribute: !0,
	type: String,
	converter: oe,
	reflect: !1,
	useDefault: !1,
	hasChanged: se
};
Symbol.metadata ??= Symbol("metadata"), ne.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
var m = class extends HTMLElement {
	static addInitializer(e) {
		this._$Ei(), (this.l ??= []).push(e);
	}
	static get observedAttributes() {
		return this.finalize(), this._$Eh && [...this._$Eh.keys()];
	}
	static createProperty(e, t = ce) {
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
		return this.elementProperties.get(e) ?? ce;
	}
	static _$Ei() {
		if (this.hasOwnProperty(p("elementProperties"))) return;
		let e = te(this);
		e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
	}
	static finalize() {
		if (this.hasOwnProperty(p("finalized"))) return;
		if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(p("properties"))) {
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
			let i = (n.converter?.toAttribute === void 0 ? oe : n.converter).toAttribute(t, n.type);
			this._$Em = e, i == null ? this.removeAttribute(r) : this.setAttribute(r, i), this._$Em = null;
		}
	}
	_$AK(e, t) {
		let n = this.constructor, r = n._$Eh.get(e);
		if (r !== void 0 && this._$Em !== r) {
			let e = n.getPropertyOptions(r), i = typeof e.converter == "function" ? { fromAttribute: e.converter } : e.converter?.fromAttribute === void 0 ? oe : e.converter;
			this._$Em = r;
			let a = i.fromAttribute(t, e.type);
			this[r] = a ?? this._$Ej?.get(r) ?? a, this._$Em = null;
		}
	}
	requestUpdate(e, t, n, r = !1, i) {
		if (e !== void 0) {
			let a = this.constructor;
			if (!1 === r && (i = this[e]), n ??= a.getPropertyOptions(e), !((n.hasChanged ?? se)(i, t) || n.useDefault && n.reflect && i === this._$Ej?.get(e) && !this.hasAttribute(a._$Eu(e, n)))) return;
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
			e = this.shouldUpdate(t), e ? (this.willUpdate(t), this._$EO?.forEach((e) => e.hostUpdate?.()), this.update(t)) : this._$EM();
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
m.elementStyles = [], m.shadowRootOptions = { mode: "open" }, m[p("elementProperties")] = /* @__PURE__ */ new Map(), m[p("finalized")] = /* @__PURE__ */ new Map(), ae?.({ ReactiveElement: m }), (ne.reactiveElementVersions ??= []).push("2.1.2");
//#endregion
//#region node_modules/lit-html/lit-html.js
var h = globalThis, g = (e) => e, le = h.trustedTypes, ue = le ? le.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, de = "$lit$", _ = `lit$${Math.random().toFixed(9).slice(2)}$`, fe = "?" + _, pe = `<${fe}>`, v = document, me = () => v.createComment(""), y = (e) => e === null || typeof e != "object" && typeof e != "function", he = Array.isArray, ge = (e) => he(e) || typeof e?.[Symbol.iterator] == "function", _e = "[ 	\n\f\r]", ve = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, ye = /-->/g, be = />/g, b = RegExp(`>|${_e}(?:([^\\s"'>=/]+)(${_e}*=${_e}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`, "g"), xe = /'/g, Se = /"/g, Ce = /^(?:script|style|textarea|title)$/i, x = ((e) => (t, ...n) => ({
	_$litType$: e,
	strings: t,
	values: n
}))(1), we = Symbol.for("lit-noChange"), S = Symbol.for("lit-nothing"), Te = /* @__PURE__ */ new WeakMap(), C = v.createTreeWalker(v, 129);
function Ee(e, t) {
	if (!he(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
	return ue === void 0 ? t : ue.createHTML(t);
}
var De = (e, t) => {
	let n = e.length - 1, r = [], i, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = ve;
	for (let t = 0; t < n; t++) {
		let n = e[t], s, c, l = -1, u = 0;
		for (; u < n.length && (o.lastIndex = u, c = o.exec(n), c !== null);) u = o.lastIndex, o === ve ? c[1] === "!--" ? o = ye : c[1] === void 0 ? c[2] === void 0 ? c[3] !== void 0 && (o = b) : (Ce.test(c[2]) && (i = RegExp("</" + c[2], "g")), o = b) : o = be : o === b ? c[0] === ">" ? (o = i ?? ve, l = -1) : c[1] === void 0 ? l = -2 : (l = o.lastIndex - c[2].length, s = c[1], o = c[3] === void 0 ? b : c[3] === "\"" ? Se : xe) : o === Se || o === xe ? o = b : o === ye || o === be ? o = ve : (o = b, i = void 0);
		let d = o === b && e[t + 1].startsWith("/>") ? " " : "";
		a += o === ve ? n + pe : l >= 0 ? (r.push(s), n.slice(0, l) + de + n.slice(l) + _ + d) : n + _ + (l === -2 ? t : d);
	}
	return [Ee(e, a + (e[n] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), r];
}, Oe = class e {
	constructor({ strings: t, _$litType$: n }, r) {
		let i;
		this.parts = [];
		let a = 0, o = 0, s = t.length - 1, c = this.parts, [l, u] = De(t, n);
		if (this.el = e.createElement(l, r), C.currentNode = this.el.content, n === 2 || n === 3) {
			let e = this.el.content.firstChild;
			e.replaceWith(...e.childNodes);
		}
		for (; (i = C.nextNode()) !== null && c.length < s;) {
			if (i.nodeType === 1) {
				if (i.hasAttributes()) for (let e of i.getAttributeNames()) if (e.endsWith(de)) {
					let t = u[o++], n = i.getAttribute(e).split(_), r = /([.?@])?(.*)/.exec(t);
					c.push({
						type: 1,
						index: a,
						name: r[2],
						strings: n,
						ctor: r[1] === "." ? Ne : r[1] === "?" ? Pe : r[1] === "@" ? Fe : Me
					}), i.removeAttribute(e);
				} else e.startsWith(_) && (c.push({
					type: 6,
					index: a
				}), i.removeAttribute(e));
				if (Ce.test(i.tagName)) {
					let e = i.textContent.split(_), t = e.length - 1;
					if (t > 0) {
						i.textContent = le ? le.emptyScript : "";
						for (let n = 0; n < t; n++) i.append(e[n], me()), C.nextNode(), c.push({
							type: 2,
							index: ++a
						});
						i.append(e[t], me());
					}
				}
			} else if (i.nodeType === 8) {
				if (i.data === fe) c.push({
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
function ke(e, t, n = e, r) {
	if (t === we) return t;
	let i = r === void 0 ? n._$Cl : n._$Co?.[r], a = y(t) ? void 0 : t._$litDirective$;
	return i?.constructor !== a && (i?._$AO?.(!1), a === void 0 ? i = void 0 : (i = new a(e), i._$AT(e, n, r)), r === void 0 ? n._$Cl = i : (n._$Co ??= [])[r] = i), i !== void 0 && (t = ke(e, i._$AS(e, t.values), i, r)), t;
}
var Ae = class {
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
		C.currentNode = r;
		let i = C.nextNode(), a = 0, o = 0, s = n[0];
		for (; s !== void 0;) {
			if (a === s.index) {
				let t;
				s.type === 2 ? t = new je(i, i.nextSibling, this, e) : s.type === 1 ? t = new s.ctor(i, s.name, s.strings, this, e) : s.type === 6 && (t = new Ie(i, this, e)), this._$AV.push(t), s = n[++o];
			}
			a !== s?.index && (i = C.nextNode(), a++);
		}
		return C.currentNode = v, r;
	}
	p(e) {
		let t = 0;
		for (let n of this._$AV) n !== void 0 && (n.strings === void 0 ? n._$AI(e[t]) : (n._$AI(e, n, t), t += n.strings.length - 2)), t++;
	}
}, je = class e {
	get _$AU() {
		return this._$AM?._$AU ?? this._$Cv;
	}
	constructor(e, t, n, r) {
		this.type = 2, this._$AH = S, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = n, this.options = r, this._$Cv = r?.isConnected ?? !0;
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
		e = ke(this, e, t), y(e) ? e === S || e == null || e === "" ? (this._$AH !== S && this._$AR(), this._$AH = S) : e !== this._$AH && e !== we && this._(e) : e._$litType$ === void 0 ? e.nodeType === void 0 ? ge(e) ? this.k(e) : this._(e) : this.T(e) : this.$(e);
	}
	O(e) {
		return this._$AA.parentNode.insertBefore(e, this._$AB);
	}
	T(e) {
		this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
	}
	_(e) {
		this._$AH !== S && y(this._$AH) ? this._$AA.nextSibling.data = e : this.T(v.createTextNode(e)), this._$AH = e;
	}
	$(e) {
		let { values: t, _$litType$: n } = e, r = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = Oe.createElement(Ee(n.h, n.h[0]), this.options)), n);
		if (this._$AH?._$AD === r) this._$AH.p(t);
		else {
			let e = new Ae(r, this), n = e.u(this.options);
			e.p(t), this.T(n), this._$AH = e;
		}
	}
	_$AC(e) {
		let t = Te.get(e.strings);
		return t === void 0 && Te.set(e.strings, t = new Oe(e)), t;
	}
	k(t) {
		he(this._$AH) || (this._$AH = [], this._$AR());
		let n = this._$AH, r, i = 0;
		for (let a of t) i === n.length ? n.push(r = new e(this.O(me()), this.O(me()), this, this.options)) : r = n[i], r._$AI(a), i++;
		i < n.length && (this._$AR(r && r._$AB.nextSibling, i), n.length = i);
	}
	_$AR(e = this._$AA.nextSibling, t) {
		for (this._$AP?.(!1, !0, t); e !== this._$AB;) {
			let t = g(e).nextSibling;
			g(e).remove(), e = t;
		}
	}
	setConnected(e) {
		this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
	}
}, Me = class {
	get tagName() {
		return this.element.tagName;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	constructor(e, t, n, r, i) {
		this.type = 1, this._$AH = S, this._$AN = void 0, this.element = e, this.name = t, this._$AM = r, this.options = i, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(/* @__PURE__ */ new String()), this.strings = n) : this._$AH = S;
	}
	_$AI(e, t = this, n, r) {
		let i = this.strings, a = !1;
		if (i === void 0) e = ke(this, e, t, 0), a = !y(e) || e !== this._$AH && e !== we, a && (this._$AH = e);
		else {
			let r = e, o, s;
			for (e = i[0], o = 0; o < i.length - 1; o++) s = ke(this, r[n + o], t, o), s === we && (s = this._$AH[o]), a ||= !y(s) || s !== this._$AH[o], s === S ? e = S : e !== S && (e += (s ?? "") + i[o + 1]), this._$AH[o] = s;
		}
		a && !r && this.j(e);
	}
	j(e) {
		e === S ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
	}
}, Ne = class extends Me {
	constructor() {
		super(...arguments), this.type = 3;
	}
	j(e) {
		this.element[this.name] = e === S ? void 0 : e;
	}
}, Pe = class extends Me {
	constructor() {
		super(...arguments), this.type = 4;
	}
	j(e) {
		this.element.toggleAttribute(this.name, !!e && e !== S);
	}
}, Fe = class extends Me {
	constructor(e, t, n, r, i) {
		super(e, t, n, r, i), this.type = 5;
	}
	_$AI(e, t = this) {
		if ((e = ke(this, e, t, 0) ?? S) === we) return;
		let n = this._$AH, r = e === S && n !== S || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, i = e !== S && (n === S || r);
		r && this.element.removeEventListener(this.name, this, n), i && this.element.addEventListener(this.name, this, e), this._$AH = e;
	}
	handleEvent(e) {
		typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
	}
}, Ie = class {
	constructor(e, t, n) {
		this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AI(e) {
		ke(this, e);
	}
}, Le = h.litHtmlPolyfillSupport;
Le?.(Oe, je), (h.litHtmlVersions ??= []).push("3.3.3");
var Re = (e, t, n) => {
	let r = n?.renderBefore ?? t, i = r._$litPart$;
	if (i === void 0) {
		let e = n?.renderBefore ?? null;
		r._$litPart$ = i = new je(t.insertBefore(me(), e), e, void 0, n ?? {});
	}
	return i._$AI(e), i;
}, ze = globalThis, Be = class extends m {
	constructor() {
		super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
	}
	createRenderRoot() {
		let e = super.createRenderRoot();
		return this.renderOptions.renderBefore ??= e.firstChild, e;
	}
	update(e) {
		let t = this.render();
		this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = Re(t, this.renderRoot, this.renderOptions);
	}
	connectedCallback() {
		super.connectedCallback(), this._$Do?.setConnected(!0);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this._$Do?.setConnected(!1);
	}
	render() {
		return we;
	}
};
Be._$litElement$ = !0, Be.finalized = !0, ze.litElementHydrateSupport?.({ LitElement: Be });
var Ve = ze.litElementPolyfillSupport;
Ve?.({ LitElement: Be }), (ze.litElementVersions ??= []).push("4.2.2");
//#endregion
//#region node_modules/@lit/reactive-element/decorators/custom-element.js
var He = (e) => (t, n) => {
	n === void 0 ? customElements.define(e, t) : n.addInitializer(() => {
		customElements.define(e, t);
	});
}, Ue = {
	attribute: !0,
	type: String,
	converter: oe,
	reflect: !1,
	hasChanged: se
}, We = (e = Ue, t, n) => {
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
function Ge(e) {
	return (t, n) => typeof n == "object" ? We(e, t, n) : ((e, t, n) => {
		let r = t.hasOwnProperty(n);
		return t.constructor.createProperty(n, e), r ? Object.getOwnPropertyDescriptor(t, n) : void 0;
	})(e, t, n);
}
//#endregion
//#region node_modules/@lit/reactive-element/decorators/state.js
function w(e) {
	return Ge({
		...e,
		state: !0,
		attribute: !1
	});
}
//#endregion
//#region node_modules/@lit/reactive-element/decorators/base.js
var Ke = (e, t, n) => (n.configurable = !0, n.enumerable = !0, Reflect.decorate && typeof t != "object" && Object.defineProperty(e, t, n), n);
//#endregion
//#region node_modules/@lit/reactive-element/decorators/query.js
function T(e, t) {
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
			return Ke(n, r, { get() {
				let n = e.call(this);
				return n === void 0 && (n = a(this), (n !== null || this.hasUpdated) && t.call(this, n)), n;
			} });
		}
		return Ke(n, r, { get() {
			return a(this);
		} });
	};
}
//#endregion
//#region node_modules/lit-html/directives/if-defined.js
var qe = (e) => e ?? S, Je = "M13,13H11V7H13M13,17H11V15H13M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z", Ye = "M15,20H9V12H4.16L12,4.16L19.84,12H15V20Z", Xe = "M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z", Ze = "M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z", Qe = "M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z", $e = "M12,15.5A3.5,3.5 0 0,1 8.5,12A3.5,3.5 0 0,1 12,8.5A3.5,3.5 0 0,1 15.5,12A3.5,3.5 0 0,1 12,15.5M19.43,12.97C19.47,12.65 19.5,12.33 19.5,12C19.5,11.67 19.47,11.34 19.43,11L21.54,9.37C21.73,9.22 21.78,8.95 21.66,8.73L19.66,5.27C19.54,5.05 19.27,4.96 19.05,5.05L16.56,6.05C16.04,5.66 15.5,5.32 14.87,5.07L14.5,2.42C14.46,2.18 14.25,2 14,2H10C9.75,2 9.54,2.18 9.5,2.42L9.13,5.07C8.5,5.32 7.96,5.66 7.44,6.05L4.95,5.05C4.73,4.96 4.46,5.05 4.34,5.27L2.34,8.73C2.21,8.95 2.27,9.22 2.46,9.37L4.57,11C4.53,11.34 4.5,11.67 4.5,12C4.5,12.33 4.53,12.65 4.57,12.97L2.46,14.63C2.27,14.78 2.21,15.05 2.34,15.27L4.34,18.73C4.46,18.95 4.73,19.03 4.95,18.95L7.44,17.94C7.96,18.34 8.5,18.68 9.13,18.93L9.5,21.58C9.54,21.82 9.75,22 10,22H14C14.25,22 14.46,21.82 14.5,21.58L14.87,18.93C15.5,18.67 16.04,18.34 16.56,17.94L19.05,18.95C19.27,19.03 19.54,18.95 19.66,18.73L21.66,15.27C21.78,15.05 21.73,14.78 21.54,14.63L19.43,12.97Z", et = "M12,16A2,2 0 0,1 14,18A2,2 0 0,1 12,20A2,2 0 0,1 10,18A2,2 0 0,1 12,16M12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12A2,2 0 0,1 12,10M12,4A2,2 0 0,1 14,6A2,2 0 0,1 12,8A2,2 0 0,1 10,6A2,2 0 0,1 12,4Z", tt = "M21 11H3V9H21V11M21 13H3V15H21V13Z", nt = "M14 2H6C4.9 2 4 2.9 4 4V20C4 21.1 4.9 22 6 22H18C19.1 22 20 21.1 20 20V8L14 2M18 20H6V4H13V9H18V20M16 11V18.1L13.9 16L11.1 18.8L8.3 16L11.1 13.2L8.9 11H16Z", rt = "M6,13H18V11H6M3,6V8H21V6M10,18H14V16H10V18Z", it = "M21.8,13H20V21H13V17.67L15.79,14.88L16.5,15C17.66,15 18.6,14.06 18.6,12.9C18.6,11.74 17.66,10.8 16.5,10.8A2.1,2.1 0 0,0 14.4,12.9L14.5,13.61L13,15.13V9.65C13.66,9.29 14.1,8.6 14.1,7.8A2.1,2.1 0 0,0 12,5.7A2.1,2.1 0 0,0 9.9,7.8C9.9,8.6 10.34,9.29 11,9.65V15.13L9.5,13.61L9.6,12.9A2.1,2.1 0 0,0 7.5,10.8A2.1,2.1 0 0,0 5.4,12.9A2.1,2.1 0 0,0 7.5,15L8.21,14.88L11,17.67V21H4V13H2.25C1.83,13 1.42,13 1.42,12.79C1.43,12.57 1.85,12.15 2.28,11.72L11,3C11.33,2.67 11.67,2.33 12,2.33C12.33,2.33 12.67,2.67 13,3L17,7V6H19V9L21.78,11.78C22.18,12.18 22.59,12.59 22.6,12.8C22.6,13 22.2,13 21.8,13M7.5,12A0.9,0.9 0 0,1 8.4,12.9A0.9,0.9 0 0,1 7.5,13.8A0.9,0.9 0 0,1 6.6,12.9A0.9,0.9 0 0,1 7.5,12M16.5,12C17,12 17.4,12.4 17.4,12.9C17.4,13.4 17,13.8 16.5,13.8A0.9,0.9 0 0,1 15.6,12.9A0.9,0.9 0 0,1 16.5,12M12,6.9C12.5,6.9 12.9,7.3 12.9,7.8C12.9,8.3 12.5,8.7 12,8.7C11.5,8.7 11.1,8.3 11.1,7.8C11.1,7.3 11.5,6.9 12,6.9Z", at = "M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,17H13V11H11V17Z", ot = "M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z", st = "M12 2C7.04 2 3 6.04 3 11C3 14.91 5.5 18.24 9 19.47V22H11V19.94C11.33 20 11.66 20 12 20S12.67 20 13 19.94V22H15V19.47C18.5 18.23 21 14.9 21 11C21 6.04 16.96 2 12 2M14.25 14L11.25 17L9.75 15.5L11 14.25L9.75 13L12.75 10L14.25 11.5L13 12.75L14.25 14M16 9H8V7H16V9Z", ct = "M17,13H7V11H17M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z", lt = "M14,3V5H17.59L7.76,14.83L9.17,16.24L19,6.41V10H21V3M19,19H5V5H12V3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V12H19V19Z", ut = "M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z", dt = "M16,7V3H14V7H10V3H8V7H8C7,7 6,8 6,9V14.5L9.5,18V21H14.5V18L18,14.5V9C18,8 17,7 16,7Z", ft = "M20.84 22.73L15.31 17.2L14.5 18V21H9.5V18L6 14.5V9C6 8.7 6.1 8.41 6.25 8.14L1.11 3L2.39 1.73L22.11 21.46L20.84 22.73M18 14.5V9C18 8 17 7 16 7V3H14V7H10.2L17.85 14.65L18 14.5M10 3H8V4.8L10 6.8V3Z", pt = "M16 7V3H14V7H10V3H8V7C7 7 6 8 6 9V14.5L9.5 18V21H14.5V18L18 14.5V9C18 8 17 7 16 7M16 13.67L13.09 16.59L12.67 17H11.33L10.92 16.59L8 13.67V9.09C8 9.06 8.06 9 8.09 9H15.92C15.95 9 16 9.06 16 9.09V13.67Z", mt = "M4.22,2A2.22,2.22 0 0,0 2,4.22V19.78C2,21 3,22 4.22,22H19.78A2.22,2.22 0 0,0 22,19.78V4.22C22,3 21,2 19.78,2H4.22M12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4M8.27,7.54L6.27,11L8,12L10,8.54L8.27,7.54M15.73,7.54L14,8.54L16,12L17.73,11L15.73,7.54M11,14V18H13V14H11Z", ht = "M19.78 2H4.22C3 2 2 3 2 4.22V19.78C2 21 3 22 4.22 22H19.78C21 22 22 21 22 19.78V4.22C22 3 21 2 19.78 2M20 13L16.55 16.45C16.19 16.81 15.75 17 15.3 17H8.7C8.25 17 7.81 16.81 7.45 16.45L4 13C3.5 12.5 3.5 11.5 4 11L7.45 7.55C7.81 7.19 8.25 7 8.7 7H15.3C15.75 7 16.19 7.19 16.55 7.55L20 11C20.5 11.5 20.5 12.5 20 13M10.5 14C10.5 13.17 11.17 12.5 12 12.5S13.5 13.17 13.5 14 12.83 15.5 12 15.5 10.5 14.83 10.5 14M15.5 12C15.5 11.17 16.17 10.5 17 10.5S18.5 11.17 18.5 12 17.83 13.5 17 13.5 15.5 12.83 15.5 12M5.5 12C5.5 11.17 6.17 10.5 7 10.5S8.5 11.17 8.5 12 7.83 13.5 7 13.5 5.5 12.83 5.5 12Z", gt = "M4.22 2A2.22 2.22 0 0 0 2 4.22V19.78C2 21 3 22 4.22 22H19.78A2.22 2.22 0 0 0 22 19.78V4.22C22 3 21 2 19.78 2H4.22M11 4.07V6H13V4.07A8 8 0 0 1 20 12A8 8 0 0 1 13 19.93V18H11V19.93A8 8 0 0 1 4 12A8 8 0 0 1 11 4.07M7.5 10.5A1.5 1.5 0 0 0 6 12C6 12.83 6.66 13.5 7.5 13.5A1.5 1.5 0 0 0 9 12A1.5 1.5 0 0 0 7.5 10.5M16.5 10.5A1.5 1.5 0 0 0 15 12A1.5 1.5 0 0 0 16.5 13.5A1.5 1.5 0 0 0 18 12A1.5 1.5 0 0 0 16.5 10.5Z", _t = "M7.5,10.5A1.5,1.5 0 0,1 9,12A1.5,1.5 0 0,1 7.5,13.5C6.66,13.5 6,12.83 6,12A1.5,1.5 0 0,1 7.5,10.5M16.5,10.5A1.5,1.5 0 0,1 18,12A1.5,1.5 0 0,1 16.5,13.5A1.5,1.5 0 0,1 15,12A1.5,1.5 0 0,1 16.5,10.5M4.22,2H19.78C21,2 22,3 22,4.22V19.78A2.22,2.22 0 0,1 19.78,22H4.22C3,22 2,21 2,19.78V4.22A2.22,2.22 0 0,1 4.22,2M12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4Z", vt = "M4.22 2A2.22 2.22 0 0 0 2 4.22V19.78C2 21 3 22 4.22 22H19.78A2.22 2.22 0 0 0 22 19.78V4.22C22 3 21 2 19.78 2H4.22M12 4A8 8 0 0 1 20 12A8 8 0 0 1 12 20A8 8 0 0 1 4 12A8 8 0 0 1 12 4M12 6A1.5 1.5 0 0 0 10.5 7.5A1.5 1.5 0 0 0 12 9A1.5 1.5 0 0 0 13.5 7.5A1.5 1.5 0 0 0 12 6M7.5 10.5A1.5 1.5 0 0 0 6 12C6 12.83 6.66 13.5 7.5 13.5A1.5 1.5 0 0 0 9 12A1.5 1.5 0 0 0 7.5 10.5M16.5 10.5A1.5 1.5 0 0 0 15 12A1.5 1.5 0 0 0 16.5 13.5A1.5 1.5 0 0 0 18 12A1.5 1.5 0 0 0 16.5 10.5Z", yt = "M10.5 16.5C10.5 15.68 11.17 15 12 15C12.83 15 13.5 15.68 13.5 16.5C13.5 17.34 12.83 18 12 18C11.17 18 10.5 17.34 10.5 16.5M10.5 7.5C10.5 6.67 11.17 6 12 6C12.83 6 13.5 6.67 13.5 7.5C13.5 8.33 12.83 9 12 9C11.17 9 10.5 8.33 10.5 7.5M4.22 2H19.78C21 2 22 3 22 4.22V19.78C22 21 21 22 19.78 22H4.22C3 22 2 21 2 19.78V4.22C2 3 3 2 4.22 2M12 4C7.58 4 4 7.58 4 12C4 16.42 7.58 20 12 20C16.42 20 20 16.42 20 12C20 7.58 16.42 4 12 4M10.5 12C10.5 11.17 11.17 10.5 12 10.5C12.83 10.5 13.5 11.17 13.5 12C13.5 12.83 12.83 13.5 12 13.5C11.17 13.5 10.5 12.83 10.5 12Z", bt = "M10 9.5V14.5H8V9.5M19.78 2C21 2 22 3 22 4.22V19.78C22 21 21 22 19.78 22H4.22C3 22 2 21 2 19.78V4.22C2 3 3 2 4.22 2M12 4C7.58 4 4 7.58 4 12C4 16.42 7.58 20 12 20C16.42 20 20 16.42 20 12C20 7.58 16.42 4 12 4M16 9.5V14.5H14V9.5Z", xt = "M4 2A2 2 0 0 0 2 4V20A2 2 0 0 0 4 22H20A2 2 0 0 0 22 20V4A2 2 0 0 0 20 2H4M4 4H20V20H4V4M11 7V11H13V7H11M6 14.75V17H9.5V14.75H6M14.5 14.75V17H18V14.75H14.5Z", St = "M8,7H10V12H8V7M4.22,2H19.78C21,2 22,3 22,4.22V19.78A2.22,2.22 0 0,1 19.78,22H4.22C3,22 2,21 2,19.78V4.22A2.22,2.22 0 0,1 4.22,2M12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4M14,7.5H16V11.5H14V7.5M10.5,16.25A1.5,1.5 0 0,1 12,14.75A1.5,1.5 0 0,1 13.5,16.25V17H10.5V16.25Z", Ct = "M13,14C9.64,14 8.54,15.35 8.18,16.24C9.25,16.7 10,17.76 10,19A3,3 0 0,1 7,22A3,3 0 0,1 4,19C4,17.69 4.83,16.58 6,16.17V7.83C4.83,7.42 4,6.31 4,5A3,3 0 0,1 7,2A3,3 0 0,1 10,5C10,6.31 9.17,7.42 8,7.83V13.12C8.88,12.47 10.16,12 12,12C14.67,12 15.56,10.66 15.85,9.77C14.77,9.32 14,8.25 14,7A3,3 0 0,1 17,4A3,3 0 0,1 20,7C20,8.34 19.12,9.5 17.91,9.86C17.65,11.29 16.68,14 13,14M7,18A1,1 0 0,0 6,19A1,1 0 0,0 7,20A1,1 0 0,0 8,19A1,1 0 0,0 7,18M7,4A1,1 0 0,0 6,5A1,1 0 0,0 7,6A1,1 0 0,0 8,5A1,1 0 0,0 7,4M17,6A1,1 0 0,0 16,7A1,1 0 0,0 17,8A1,1 0 0,0 18,7A1,1 0 0,0 17,6Z", wt = "M21.41 11.58L12.41 2.58A2 2 0 0 0 11 2H4A2 2 0 0 0 2 4V11A2 2 0 0 0 2.59 12.42L11.59 21.42A2 2 0 0 0 13 22A2 2 0 0 0 14.41 21.41L21.41 14.41A2 2 0 0 0 22 13A2 2 0 0 0 21.41 11.58M13 20L4 11V4H11L20 13M6.5 5A1.5 1.5 0 1 1 5 6.5A1.5 1.5 0 0 1 6.5 5Z", Tt = "M17 6H7C3.69 6 1 8.69 1 12S3.69 18 7 18H17C20.31 18 23 15.31 23 12S20.31 6 17 6M17 16H7C4.79 16 3 14.21 3 12S4.79 8 7 8H17C19.21 8 21 9.79 21 12S19.21 16 17 16M17 9C15.34 9 14 10.34 14 12S15.34 15 17 15 20 13.66 20 12 18.66 9 17 9Z", Et = "M21.71 20.29L20.29 21.71A1 1 0 0 1 18.88 21.71L7 9.85A3.81 3.81 0 0 1 6 10A4 4 0 0 1 2.22 4.7L4.76 7.24L5.29 6.71L6.71 5.29L7.24 4.76L4.7 2.22A4 4 0 0 1 10 6A3.81 3.81 0 0 1 9.85 7L21.71 18.88A1 1 0 0 1 21.71 20.29M2.29 18.88A1 1 0 0 0 2.29 20.29L3.71 21.71A1 1 0 0 0 5.12 21.71L10.59 16.25L7.76 13.42M20 2L16 4V6L13.83 8.17L15.83 10.17L18 8H20L22 4Z", Dt = "M9,3V4H4V6H5V19A2,2 0 0,0 7,21H17A2,2 0 0,0 19,19V6H20V4H15V3H9M7,6H17V19H7V6M9,8V17H11V8H9M13,8V17H15V8H13Z", Ot = "M2 12H4V17H20V12H22V17C22 18.11 21.11 19 20 19H4C2.9 19 2 18.11 2 17V12M12 2L6.46 7.46L7.88 8.88L11 5.75V15H13V5.75L16.13 8.88L17.55 7.45L12 2Z", kt = "M16 10H8V8H16M2 17A2 2 0 0 0 4 19H20A2 2 0 0 0 22 17V12H20V17H4V12H2Z", At = "M2 12H4V17H20V12H22V17A2 2 0 0 1 20 19H4A2 2 0 0 1 2 17M11 5H13V8H16V10H13V13H11V10H8V8H11Z", jt = "M2 17A2 2 0 0 0 4 19H20A2 2 0 0 0 22 17V12H20V17H4V12H2M14.12 5.46L15.54 6.88L13.41 9L15.54 11.12L14.12 12.54L12 10.41L9.88 12.54L8.46 11.12L10.59 9L8.46 6.88L9.88 5.46L12 7.59Z", Mt = "M3,17V19H9V17H3M3,5V7H13V5H3M13,21V19H21V17H13V15H11V21H13M7,9V11H3V13H7V15H9V9H7M21,13V11H11V13H21M15,9H17V7H21V5H17V3H15V9Z", Nt = [{
	value: "markdown",
	label: "Markdown"
}, {
	value: "json",
	label: "JSON"
}], Pt = {
	markdown: "text/markdown;charset=utf-8",
	json: "application/json;charset=utf-8"
}, Ft = () => ({
	format: "markdown",
	includeHistory: !1,
	saving: !1,
	error: null
}), It = (e, t) => e ? {
	...e,
	...t
} : null, Lt = (e) => ({
	type: "outlet_binder/export",
	format: e.format,
	include_history: e.includeHistory
}), Rt = (e) => e === 0 ? null : `${e} staged ${e === 1 ? "change is" : "changes are"} not in the file. It shows what has been committed.`, zt = (e, t) => {
	let n = URL.createObjectURL(new Blob([e.content], { type: Pt[t] })), r = document.createElement("a");
	r.href = n, r.download = e.filename, document.body.append(r), r.click(), r.remove(), URL.revokeObjectURL(n);
}, E = {
	primaryText: {
		light: "#141414",
		dark: "#e1e1e1"
	},
	secondaryText: {
		light: "#5e5e5e",
		dark: "#9b9b9b"
	},
	disabledText: {
		light: "#bdbdbd",
		dark: "#6f6f6f"
	},
	accent: {
		light: "#009ac7",
		dark: "#009ac7"
	},
	error: {
		light: "#db4437",
		dark: "#db4437"
	},
	warning: {
		light: "#ffa600",
		dark: "#ffa600"
	},
	pageBackground: {
		light: "#fafafa",
		dark: "#111111"
	},
	cardBackground: {
		light: "#ffffff",
		dark: "#1c1c1c"
	},
	obElementName: {
		light: "#6c85a3",
		dark: "#6c85a3"
	},
	buildStamp: {
		light: "#b58900",
		dark: "#ffe082"
	},
	onAccent: {
		light: "#ffffff",
		dark: "#ffffff"
	},
	hoverBox: {
		light: "#2b2f33",
		dark: "#dfe2e5"
	},
	hoverData: {
		light: "#b8bec4",
		dark: "#4a5057"
	},
	hoverTitle: {
		light: "#ffffff",
		dark: "#14171a"
	},
	hoverStop: {
		light: "#ff6b5e",
		dark: "#d93025"
	}
}, D = (e) => `${e / 16}rem`, Bt = {
	fontFamily: "Roboto, sans-serif",
	fontSize: D(14),
	fontWeight: 400,
	color: E.primaryText,
	fontStyle: "normal",
	textAlign: "start"
}, Vt = {
	"ob-element-name": { changes: { color: E.obElementName } },
	"small-text": { changes: { fontSize: D(12) } },
	"tiny-text": { changes: { fontSize: D(10) } },
	"supporting-text": { changes: { color: E.secondaryText } },
	"error-text": { changes: { color: E.error } },
	"warning-text": { changes: { color: E.warning } },
	"disabled-text": { changes: { color: E.disabledText } },
	emphasis: { changes: { fontWeight: 700 } },
	"italic-text": { changes: { fontStyle: "italic" } },
	medium: { changes: { fontWeight: 500 } },
	"strong-hover-text": { changes: { color: E.hoverTitle } },
	"text-on-fill": { changes: { color: E.onAccent } }
}, Ht = {
	"hover-text": { fontSize: "0.85em" },
	"clickable-outline": { outline: 40 },
	"strike-through": { strikeThrough: !0 }
};
Object.keys(Vt), Object.keys(Ht);
var O = {
	"page-title": {
		parent: "base",
		changes: { fontSize: D(20) }
	},
	"heading-text": {
		parent: "base",
		changes: { fontSize: D(16) },
		family: !0
	},
	heading: {
		parent: "heading-text",
		changes: {},
		adds: ["medium"]
	},
	"tab-label": {
		parent: "heading-text",
		changes: {},
		adds: ["medium"],
		states: {
			hover: { color: E.accent },
			selected: {
				color: E.accent,
				underline: E.accent
			}
		},
		underlineWidth: D(2)
	},
	"table-division-heading": {
		parent: "heading-text",
		changes: {}
	},
	"dialog-title": {
		parent: "heading",
		changes: {}
	},
	"dialog-section": {
		parent: "heading",
		changes: {},
		adds: ["ob-element-name"]
	},
	"dialog-field-prompt": {
		parent: "base",
		changes: {},
		adds: ["ob-element-name", "small-text"]
	},
	"dialog-field-note": {
		parent: "base",
		changes: {},
		adds: ["supporting-text", "small-text"]
	},
	"column-heading": {
		parent: "base",
		changes: {},
		adds: ["supporting-text", "emphasis"]
	},
	"dialog-metadata": {
		parent: "dialog-field-note",
		changes: { fontFamily: "monospace" },
		adds: ["tiny-text"]
	},
	hover: {
		parent: "base",
		changes: {},
		adds: ["hover-text"],
		family: !0
	},
	"hover-title": {
		parent: "hover",
		changes: {},
		adds: ["strong-hover-text", "emphasis"]
	},
	"hover-data": {
		parent: "hover",
		changes: { color: E.hoverData }
	},
	"hover-prompt": {
		parent: "hover",
		changes: { textAlign: "end" },
		adds: ["ob-element-name", "emphasis"]
	},
	"badge-text": {
		parent: "base",
		changes: { fontSize: D(9) },
		adds: ["emphasis"],
		family: !0,
		provisional: !0
	},
	"debug-badge-text": {
		parent: "badge-text",
		changes: { letterSpacing: "0.04em" },
		adds: ["error-text"],
		provisional: !0
	},
	"new-badge-text": {
		parent: "badge-text",
		changes: { lineHeight: 1.5 },
		adds: ["text-on-fill"],
		provisional: !0
	},
	"pending-marker": {
		parent: "base",
		changes: { color: E.accent },
		adds: ["emphasis"],
		provisional: !0
	},
	"debug-delete-label": {
		parent: "base",
		changes: { lineHeight: 1.3 },
		states: { hover: { color: E.onAccent } },
		adds: ["small-text", "error-text"],
		provisional: !0
	},
	"build-stamp": {
		parent: "base",
		changes: { color: E.buildStamp }
	},
	"info-cue": {
		parent: "base",
		changes: {
			fontFamily: "Georgia, serif",
			fontStyle: "italic"
		},
		states: { hover: { color: E.primaryText } },
		adds: [
			"tiny-text",
			"supporting-text",
			"emphasis"
		],
		provisional: !0
	},
	"hover-action": {
		parent: "hover",
		changes: {},
		adds: ["strong-hover-text"],
		provisional: !0
	}
};
Object.keys(O).filter((e) => O[e].family === !0), Object.keys(O).filter((e) => O[e].provisional === !0);
var Ut = ["base", ...Object.keys(O)], Wt = (e) => `ts-${e}`, Gt = (e, t) => {
	let n = [], r = /* @__PURE__ */ new Set(), i = t;
	for (; i !== "base";) {
		if (r.has(i)) throw Error(`text style "${t}" has a cycle through "${i}"`);
		if (r.add(i), !Object.hasOwn(e, i)) throw Error(`text style "${i}" is not defined`);
		let a = e[i];
		n.unshift(a), i = a.parent;
	}
	return n;
}, Kt = (e, t) => Gt(e, t).flatMap((e) => [...e.adds ?? []]), k = (e, ...t) => [.../* @__PURE__ */ new Set([
	e,
	...Kt(O, e),
	...t
])].map(Wt).join(" "), A = (...e) => e.map(Wt).join(" "), qt = (e, t) => Gt(e, t).reduce((e, t) => ({
	...e,
	...t.changes
}), Bt), Jt = (e, t) => new Set(Gt(e, t).flatMap((e) => Object.keys(e.changes))), Yt = ":host", Xt = (e) => [
	...e.fontFamily === void 0 ? [] : [`font-family: ${e.fontFamily};`],
	...e.fontSize === void 0 ? [] : [`font-size: ${e.fontSize};`],
	...e.fontWeight === void 0 ? [] : [`font-weight: ${e.fontWeight};`],
	...e.color === void 0 ? [] : [`color: ${e.color.light};`],
	...e.fontStyle === void 0 ? [] : [`font-style: ${e.fontStyle};`],
	...e.textAlign === void 0 ? [] : [`text-align: ${e.textAlign};`],
	...e.lineHeight === void 0 ? [] : [`line-height: ${e.lineHeight};`],
	...e.letterSpacing === void 0 ? [] : [`letter-spacing: ${e.letterSpacing};`]
], Zt = (e, t) => [`color: ${e.color[t]};`, ...e.underline === void 0 ? [] : [`border-bottom-color: ${e.underline[t]};`]], Qt = (e, t) => e === void 0 ? [] : [{
	selectors: t,
	light: Zt(e, "light"),
	dark: Zt(e, "dark")
}], $t = (e, t) => {
	let n = qt(e, t), r = Jt(e, t);
	return {
		...n,
		fontStyle: r.has("fontStyle") ? n.fontStyle : void 0,
		textAlign: r.has("textAlign") ? n.textAlign : void 0
	};
}, en = (e) => Ut.flatMap((t) => {
	let n = qt(e, t), r = `.${Wt(t)}`, i = t === "base" ? void 0 : e[t], a = i?.underlineWidth;
	return [
		{
			selectors: t === "base" ? [Yt, r] : [r],
			light: [...Xt($t(e, t)), ...a === void 0 ? [] : [`border-bottom: ${a} solid transparent;`]],
			dark: [`color: ${n.color.dark};`]
		},
		...Qt(i?.states?.hover, [`${r}:hover`, `${r}:focus-visible`]),
		...Qt(i?.states?.selected, [`${r}[aria-selected="true"]`])
	];
}), tn = (e) => Object.keys(e).map((t) => {
	let { changes: n } = e[t];
	return {
		selectors: [`.${Wt(t)}`],
		light: Xt(n),
		dark: n.color === void 0 ? [] : [`color: ${n.color.dark};`]
	};
}), nn = (e) => "outline" in e ? `border-color: color-mix(in srgb, currentColor ${e.outline}%, transparent);` : "strikeThrough" in e ? "text-decoration: line-through;" : `font-size: ${e.fontSize};`, rn = (e) => Object.keys(e).map((t) => ({
	selectors: [`.${Wt(t)}`],
	light: [nn(e[t])],
	dark: []
})), an = (e) => e === Yt ? ":host(:not([data-theme=\"light\"]))" : `:host(:not([data-theme="light"])) ${e}`, on = (e) => e === Yt ? ":host([data-theme=\"dark\"])" : `:host([data-theme="dark"]) ${e}`, sn = (e, t) => `${e.join(",\n")} {\n  ${t.join("\n  ")}\n}`, cn = (e) => {
	let t = e.map((e) => sn(e.selectors, e.light)), n = (t) => e.filter((e) => e.dark.length > 0).map((e) => sn(e.selectors.map(t), e.dark));
	return [
		...t,
		`@media (prefers-color-scheme: dark) {\n${n(an).join("\n")}\n}`,
		...n(on)
	].join("\n");
}, ln = (e, t = Vt, n = Ht) => cn([
	...en(e),
	...tn(t),
	...rn(n)
]), un = () => ln(O), dn = (e, t) => e ? t : null, j = (e, t) => x`<p class="dialog-title ${k("dialog-title")}">${e}${t === null ? S : x` <span class="build-stamp ${k("build-stamp")}">${t}</span>`}</p>`, fn = {
	"hover-box": {
		background: E.hoverBox,
		color: E.hoverData,
		radius: "6px",
		shadow: "0 2px 12px rgba(0, 0, 0, 0.35)",
		vars: { "--tip-stop": E.hoverStop }
	},
	"modal-dialog-box": {
		background: {
			light: "#ffffff",
			dark: "rgba(255, 255, 255, 0.12)"
		},
		radius: "8px",
		shadow: "0 4px 24px rgba(0, 0, 0, 0.2)",
		color: E.primaryText,
		border: {
			light: "none",
			dark: "1px solid rgba(255, 255, 255, 0.18)"
		},
		blur: "14px",
		backdrop: "rgba(0, 0, 0, 0.4)"
	}
};
Object.keys(fn);
var M = (e) => `sf-${e}`, pn = (e, t) => [
	`background: ${e.background[t]};`,
	...e.color === void 0 ? [] : [`color: ${e.color[t]};`],
	...t === "light" ? [`border-radius: ${e.radius};`, `box-shadow: ${e.shadow};`] : [],
	...e.border === void 0 ? [] : [`border: ${e.border[t]};`],
	...t === "dark" && e.blur !== void 0 ? [`-webkit-backdrop-filter: blur(${e.blur});`, `backdrop-filter: blur(${e.blur});`] : [],
	...Object.entries(e.vars ?? {}).map(([e, n]) => `${e}: ${n[t]};`)
], mn = (e) => Object.keys(e).flatMap((t) => {
	let n = e[t], r = `.${M(t)}`;
	return [{
		selectors: [r],
		light: pn(n, "light"),
		dark: pn(n, "dark")
	}, ...n.backdrop === void 0 ? [] : [{
		selectors: [`${r}::backdrop`],
		light: [`background: ${n.backdrop};`],
		dark: []
	}]];
}), hn = (e) => cn(mn(e)), gn = () => hn(fn);
//#endregion
//#region src/outlet-binder-panel/export-view.ts
function _n(e, t, n, r) {
	return e ? x`
    <dialog
      class="export-dialog ${M("modal-dialog-box")}"
      @close=${() => n.close()}
      @cancel=${(e) => n.cancel(e)}
    >
      <div class="dialog-body">
        ${j("Export the current state", r)}
        <fieldset class="export-formats" ?disabled=${e.saving}>
          <legend class=${k("dialog-field-prompt")}>Format</legend>
          ${Nt.map((t) => x`
              <label class="choice-row">
                <input
                  type="radio"
                  name="export-format"
                  value=${t.value}
                  .checked=${t.value === e.format}
                  @change=${() => n.setFormat(t.value)}
                />
                ${t.label}
              </label>
            `)}
        </fieldset>
        <label class="choice-row">
          <input
            type="checkbox"
            .checked=${e.includeHistory}
            ?disabled=${e.saving}
            @change=${(e) => n.setIncludeHistory(e.target.checked)}
          />
          Include Plugged Into history
        </label>
        ${t ? x`<p class="export-notice ${A("supporting-text")}">${t}</p>` : ""}
        ${e.error ? x`<p class="error ${A("error-text")}">${e.error}</p>` : ""}
      </div>
      <div class="dialog-actions">
        <button ?disabled=${e.saving} @click=${() => n.close()}>Cancel</button>
        <button class="go" ?disabled=${e.saving} @click=${() => n.run()}>
          ${e.saving ? "Exporting…" : "Download"}
        </button>
      </div>
    </dialog>
  ` : x`<dialog class="export-dialog ${M("modal-dialog-box")}" @close=${() => n.close()}></dialog>`;
}
//#endregion
//#region src/outlet-binder-panel/control-styles.ts
var vn = {
	plainText: {
		light: "#009ac7",
		dark: "#37c8fd"
	},
	plainHover: {
		light: "#dff3fc",
		dark: "#002e3e"
	},
	main: {
		light: "#009ac7",
		dark: "#009ac7"
	},
	mainHover: {
		light: "#006787",
		dark: "#006787"
	},
	danger: {
		light: "#dc3146",
		dark: "#b30532"
	},
	dangerHover: {
		light: "#b30532",
		dark: "#8a132c"
	},
	go: {
		light: "#00883c",
		dark: "#036730"
	},
	goHover: {
		light: "#036730",
		dark: "#0a5027"
	},
	disabledFill: {
		light: "#cccccc",
		dark: "#4a4a4a"
	},
	disabledText: {
		light: "#f3f3f3",
		dark: "#7a7a7a"
	},
	goText: {
		light: "#036730",
		dark: "#00ac49"
	},
	dangerText: {
		light: "#b30532",
		dark: "#f3676c"
	},
	disabledQuiet: {
		light: "#b1b1b1",
		dark: "#7a7a7a"
	},
	onFill: {
		light: "#ffffff",
		dark: "#ffffff"
	},
	iconHover: {
		light: "rgba(0, 0, 0, 0.08)",
		dark: "rgba(255, 255, 255, 0.12)"
	}
};
Object.keys(vn);
var yn = (e) => `--ob-btn-${e.replace(/[A-Z]/g, (e) => `-${e.toLowerCase()}`)}`, bn = {
	linked: E.error,
	plug: E.accent,
	unavailable: E.disabledText,
	quiet: E.secondaryText
};
Object.keys(bn);
var xn = (e) => `--ob-icon-${e.replace(/[A-Z]/g, (e) => `-${e.toLowerCase()}`)}`, Sn = {
	hoverColor: vn.plainText,
	wash: {
		hover: 12,
		pressed: 18
	},
	room: {
		block: "3px",
		inline: "2px"
	},
	radius: "5px",
	border: "1px"
}, Cn = () => "ct-clickable", wn = (e) => `background: color-mix(in srgb, currentColor ${e}%, transparent);`, Tn = a(`${gn()}\n${`${((e = vn) => {
	let t = Object.entries(e), n = (e) => t.map(([t, n]) => `${yn(t)}: ${n[e]};`);
	return cn([{
		selectors: [":host"],
		light: n("light"),
		dark: n("dark")
	}]);
})()}\n${((e = bn) => {
	let t = Object.entries(e), n = (e) => t.map(([t, n]) => `${xn(t)}: ${n[e]};`);
	return cn([{
		selectors: [":host"],
		light: n("light"),
		dark: n("dark")
	}]);
})()}\n${((e = Sn) => {
	let t = `.${Cn()}`, n = (t) => `-${parseFloat(t) + parseFloat(e.border)}px`;
	return `${[
		`${t} {`,
		`  border: ${e.border} solid transparent;`,
		"  background: none;",
		`  padding: ${e.room.block} ${e.room.inline};`,
		`  margin: ${n(e.room.block)} ${n(e.room.inline)};`,
		`  border-radius: ${e.radius};`,
		"  font: inherit;",
		"  color: inherit;",
		"  text-align: inherit;",
		"  cursor: pointer;",
		"}",
		`${t}:hover,\n${t}:focus-visible {`,
		`  ${wn(e.wash.hover)}`,
		"}",
		`${t}:active {`,
		`  ${wn(e.wash.pressed)}`,
		"}"
	].join("\n")}\n${cn([{
		selectors: [
			`${t}:hover`,
			`${t}:focus-visible`,
			`${t}:active`
		],
		light: [`color: ${e.hoverColor.light};`],
		dark: [`color: ${e.hoverColor.dark};`]
	}])}`;
})()}`}\n${un()}`), En = o`
  :host {
    display: flex;
    flex-direction: column;
    height: 100vh;
    box-sizing: border-box;
    padding: 24px;
    color-scheme: light dark;
    background: #fff;
    /* Floor, not a true sync -- the three .structured-table elements are
       independent tables (#130), so their thead rows can't share a real
       height. Read by .th-stack/.th-row (below, on the <th>'s own direct
       wrapper <div>, not the <th> itself -- min-height set directly on a
       sticky <th> has zero effect on this table's auto layout), sized to the
       co-table's naturally-taller two-line header (.th-stack, about 48px), so
       the isolated tables' plain one-line header (New button only, about 29px)
       grows to meet it instead of leaving their "Isolated - N" band sitting
       higher than the co-table's own first section-header row. rem, not px --
       an accessibility root-font-size preference (not the same as ordinary
       browser page zoom, which scales px/rem alike) only scales rem/em, so a
       px floor would ignore it entirely; see the .link-btn font-size comment
       elsewhere in this file for the same reasoning. If the co-table's own
       header ever grows past this (longer label text, a bumped root font
       size), the two drift apart -- not handled, since nothing today does. */
    --structured-header-min-height: 3.25rem;
    /* Column-linking tint (#167): a low-alpha background painted on the
       Appliances/Unmanaged Outlets tables and co-table columns, sitting
       behind any row/cell that already sets its own background
       (.row-shade, tr.section-header's blue tints, the sticky thead) --
       those simply paint over it in normal DOM stacking order, no
       special CSS needed for that layering. Bumped up in dark mode
       (below) since the same alpha reads as barely-there against
       #1c1c1c; light-mode values are the default here. */
    --column-tint-appliance: rgba(76, 175, 80, 0.08);
    --column-tint-uo: rgba(121, 85, 72, 0.08);
    /* The button colours, --ob-btn-*, are generated into :host in light and
       dark from BUTTON_COLOURS (control-styles.ts); the rules here read them. */
  }
  .header-bar {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    padding-bottom: 16px;
  }
  .header-bar h1 {
    margin: 0;
  }
  /* Global debug-mode indicator (#292), the header-level counterpart to the
     debug-delete-btn. Reuses that control's error-color/dashed signifier
     rather than .new-badge's primary-color -- both announce the same
     condition (destructive per-row deletes are exposed), so they should read
     as one family. Pill shape borrowed from .new-badge since this sits
     beside heading text rather than acting as a button. */
  .debug-mode-badge {
    display: inline-block;
    margin-right: 10px;
    padding: 1px 7px;
    border: 1px dashed var(--error-color, #b00020);
    border-radius: 8px;
    vertical-align: middle;
  }
  /* The header-bar's right side: the hamburger menu (#403), the permanent,
     always-right-most entry point under justify-content: space-between. The
     theme select lives in the Settings dialog the menu's last entry opens,
     and the region select in the Configure dialog's options flow. */
  .header-controls {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  /* The main-screen filter's pop-over (#529): the menu's own box (.menu-list,
     so it is frosted in dark mode alike), holding the dialogs' filter input
     and a close button on one row, under a drag handle. Its wrapper is not a .menu-wrap: the
     menu treats a click inside any .menu-wrap as a click inside the menu. The browser's own search-field clear
     button is hidden: closing is what clears. */
  .main-filter:not([hidden]) {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  /* The drag handle: a grip strip along the top. touch-action: none, so a
     finger dragging it moves the pop-over rather than scrolling the page. */
  .main-filter-handle {
    display: flex;
    justify-content: center;
    cursor: move;
    touch-action: none;
    user-select: none;
    --ob-icon-colour: var(--ob-icon-quiet);
  }
  .main-filter-handle .menu-entry-icon {
    fill: var(--ob-icon-colour);
  }
  .main-filter-row {
    display: flex;
    align-items: center;
    gap: 4px;
  }
  .main-filter-input {
    flex: 1 1 auto;
    min-width: 0;
  }
  .main-filter-input::-webkit-search-cancel-button {
    -webkit-appearance: none;
    appearance: none;
  }
  .main-filter-close {
    flex: none;
    border: none;
    background: none;
    padding: 0;
    min-width: 36px;
    min-height: 36px;
    border-radius: 50%;
    transition: background-color 0.15s ease-out;
    cursor: pointer;
    color: inherit;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }
  /* #311: the session toolbar's own row, centred below the title. A
     sibling of .header-bar and .scroll-region (outside the scroll
     container), so it stays pinned with the header exactly as the header
     does. The row only exists in the DOM while something is staged, so it
     takes no height otherwise -- content moves down by one row when the
     first change is staged, and back up after Commit or Flush. */
  .toolbar-row {
    flex: 0 0 auto;
    display: flex;
    justify-content: center;
    padding-bottom: 16px;
  }
  /* #290: the medium tier's tab row -- a sibling of .toolbar-row and
     .scroll-region, so it stays pinned under the title and toolbar the
     same way they do. Underline tabs, as in HA's own settings pages: plain
     text on one full-width divider line sitting directly on the table, the
     selected tab marked by a thick primary-colour underline. Pill-shaped
     .session-btn tabs were tried first and rejected live -- they read as
     more buttons and didn't connect to the table below. Text and line
     colours are the table headings' own pair, so dark mode needs nothing
     extra. */
  .tab-row {
    flex: 0 0 auto;
    display: flex;
    justify-content: center;
    border-bottom: 1px solid var(--divider-color, #e0e0e0);
    /* A gap between the tab line and the table's own header, on every
       tab -- without it the table sits flush on the line (live review). */
    margin-bottom: 8px;
  }
  .tab-btn {
    padding: 8px 16px;
    background: none;
    border: none;
    /* Overlaps the row's own 1px line, so the selected underline (the Tab
       label style's border) sits on it rather than below it. */
    margin-bottom: -1px;
    cursor: pointer;
  }
  /* #320: in the narrow tier the count drops under the name, so three
     labels fit a phone's width on one row. */
  .tab-row.narrow .tab-btn {
    padding: 8px 8px;
  }
  .tab-row.narrow .tab-count,
  .tab-row.narrow .tab-match {
    display: block;
  }
  /* Edit-session toolbar (#190). The group itself always renders in Batch
     mode, and in Immediate mode only when something is staged -- once
     rendered, buttons stay visible and individually disabled rather than
     hidden one at a time. Copies
     .create-btn's look (below) under its own selector: that rule is scoped
     to .structured-table thead, which this toolbar isn't inside. */
  .session-toolbar {
    display: flex;
    gap: 6px;
  }
  .session-btn {
    padding: 2px 9px;
    font: inherit;
    color: var(--ob-btn-plain-text);
    background: none;
    border: 1px solid currentColor;
    border-radius: 10px;
    cursor: pointer;
    transition: background-color 0.15s ease-out;
  }
  /* Outlined, as HA's outlined buttons: hover and focus tint the button in
     its own colour rather than filling it, and only while it is enabled. */
  .session-btn:focus-visible:not(:disabled) {
    background: color-mix(in srgb, currentColor 14%, transparent);
  }
  @media (hover: hover) {
    .session-btn:hover:not(:disabled) {
      background: color-mix(in srgb, currentColor 14%, transparent);
    }
  }
  .session-btn:disabled {
    color: var(--ob-btn-disabled-quiet);
    cursor: default;
  }
  /* Flush is destructive (discards every staged change, #300's confirm
     dialog exists because of it) -- red like .dialog-actions button.danger,
     not the same blue as Undo/Redo, which are reversible. Enabled only, so a
     disabled Flush keeps .session-btn:disabled's grey. */
  .session-btn.danger:not(:disabled) {
    color: var(--ob-btn-danger-text);
  }
  /* Commit is the "go" action -- it writes every staged change for real
     (#301's own confirm dialog exists because of that), so it gets its
     own green, distinct from both Undo/Redo's neutral blue and Flush's
     destructive red -- like .dialog-actions button.go below. Enabled only,
     like Flush. */
  .session-btn.go:not(:disabled) {
    color: var(--ob-btn-go-text);
  }
  /* Batch mode's tray icon (#537), before the label of a toolbar button or
     of a dialog button that stages. It takes the button's text colour, so
     it greys out with a disabled button. */
  .tray-icon {
    width: 1.2em;
    height: 1.2em;
    margin-right: 0.3em;
    fill: currentColor;
    vertical-align: -0.25em;
  }
  /* .theme-options (#167, browser-local override -- see loadStoredTheme's
     own comment) is a radio group in the settings dialog. Deliberately not
     an .edit-field: that rule's bordered, padded input styling is meant for
     text inputs and would box each radio. Option text inherits the dialog's
     own colour, which the dark rules below set; a var(--primary-text-color)
     here stays dark on dark. */
  .theme-options {
    margin: 8px 0;
    padding: 0;
    border: 0;
  }
  .theme-options legend {
    padding: 0;
  }
  .theme-option {
    display: block;
    margin: 4px 0;
  }
  /* .choice-row (#173) is the highlight bar on every selectable row in a
     dialog: the theme radios, the Appliance picker and both Unmanaged Outlet
     tick-box lists. A light tint follows the mouse or keyboard focus and
     a strong one marks what is chosen; a disabled row (e.g. the one
     holding the current Appliance) stays plain. The checked and disabled
     rules sit last and out-rank :hover, so a hovered chosen row keeps its
     strong tint. Mixing towards transparent lets the row's own background
     show through in both themes. Group headings are not rows and get no
     class. */
  .choice-row {
    padding: 2px 6px;
    border-radius: 4px;
    cursor: pointer;
  }
  .choice-row:hover,
  .choice-row:focus-within {
    background: color-mix(in srgb, var(--primary-color, #03a9f4) 12%, transparent);
  }
  .choice-row:has(input:checked) {
    background: color-mix(in srgb, var(--primary-color, #03a9f4) 30%, transparent);
  }
  .choice-row:has(input:disabled) {
    background: none;
    cursor: default;
  }
  /* min-height: 0 overrides flexbox's default min-height: auto on a flex
     child, which would otherwise let this grow to fit its content instead of
     respecting the flex parent's height -- the actual scroll container, so
     the header-bar above stays a plain, non-overlapping sibling rather than
     an overlay sharing its scrollbar. It does not scroll itself -- .panes
     below it does, so each of the three tables can scroll independently. */
  .scroll-region {
    flex: 1 1 auto;
    min-height: 0;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
  .panes {
    flex: 1 1 auto;
    min-height: 0;
    display: flex;
    align-items: stretch;
    /* "safe" -- plain justify-content: center on a flex row that ends up
       wider than its container is a well-documented CSS trap: default
       ("unsafe") centering can push the *start*-side item's overflow past
       the container's start edge with nothing able to scroll back to it,
       so it silently vanishes while the end-side item stays fully visible
       -- exactly the asymmetric "Isolated Appliances disappears, Isolated
       Unmanaged Outlets stays visible" narrow-window bug this fixes. "safe"
       falls back to start-alignment once content overflows, guaranteeing
       everything stays reachable; centers normally whenever it fits. */
    justify-content: safe center;
    gap: 4px;
  }
  /* Every pane scrolls its own table. A pane sized to its table's
     fractional width (e.g. 653.3px) loses that fraction once a vertical
     scrollbar takes its ~15px, and the browser then shows a horizontal
     scrollbar with nothing to scroll -- caught live (#290) whenever the
     central table's bottom section was expanded. Reserving the vertical
     scrollbar's gutter up front keeps the width from depending on whether
     it shows; tried live against a 1px padding-inline-end, which did not
     help. Overlay scrollbars (Android) have no gutter, so this is a no-op
     there. */
  .pane {
    scrollbar-gutter: stable;
  }
  /* A fixed 280px basis, not sized off content (#331): a card band drops a
     collapsed section's cards from the DOM, so a content-sized pane would
     shrink and shift the row on every collapse. Cards fill the width, so a
     fixed basis leaves no slack. It can still shrink when the row doesn't
     fit. */
  .pane-side {
    flex: 0 1 280px;
    max-width: 280px;
    overflow-y: auto;
  }
  /* flex-grow: 0, not 1 -- a growing pane-main would consume all remaining
     row width, and the CO table (width: auto; margin: 0 auto, from the base
     .structured-table rule) would then center its own narrower content
     *inside* that oversized pane, leaving a visible gap to the side panes
     despite .panes' own small gap. Sized off its own content instead,
     matching .pane-side, so the group of three panes sits close together and
     .panes' justify-content: center above centers the group as a whole.
     min-width: 0 is still what lets this pane shrink below its table's
     natural width when the row doesn't fit -- without it a flex item refuses
     to go under its content size, so an over-wide CO table would widen the
     whole three-pane row and push a side pane off-screen instead of
     scrolling inside its own pane. */
  .pane-main {
    flex: 0 1 auto;
    min-width: 0;
    overflow: auto;
  }
  /* #290's medium tier: one pane at a time, chosen by the tab row
     below. Only the Smart Devices tab uses this; the Appliances and Unmanaged
     Outlets tabs render capped cards (.entity-cards).
     Replaces the old max-width: 900px rule that stacked all three
     panes -- that keyed on the viewport, and the tier has to change the
     DOM anyway (tabs, one table), so it lives in panel.ts's ResizeObserver
     state instead. min-width: 0 lets the pane shrink below its table's
     natural width and scroll that table inside itself, same as
     .pane-main above. */
  .pane-single {
    flex: 1 1 auto;
    min-width: 0;
    overflow: auto;
  }
  table {
    border-collapse: collapse;
    width: 100%;
  }
  th,
  td {
    text-align: left;
    border-bottom: 1px solid var(--divider-color, #e0e0e0);
  }
  th {
    padding: 4px 12px 4px 0;
  }
  td {
    vertical-align: top;
    padding: 8px 12px;
  }
  /* The pending-value cell marker (#190) -- a bare asterisk, deliberately
     not backtick-quoted in this comment since it sits inside a template
     literal. Just enough to be visible and discoverable (cursor: help hints
     at the tooltip carrying what Commit will do) -- the sibling .pending row
     class it sits alongside carries no styling of its own here at all; a
     tint/border treatment for a pending row or value is undecided. */
  .pending-marker {
    appearance: none;
    border: none;
    background: none;
    padding: 0;
    font: inherit;
    cursor: help;
    margin-right: 2px;
    /* WCAG 2.5.8 tap target, as a real box rather than a positioned
       ::before -- a positioned pseudo-element would paint over the
       neighbouring link button and take its taps (#312). */
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 24px;
    min-height: 24px;
  }
  /* The one shared tooltip popover (#312): position: fixed, rendered once
     outside .scroll-region so nothing clips it. Its colours, corners and
     shadow are the Hover box surface's, and its text the Hover styles'. */
  /* A manual popover (#546), in the top layer above any open dialog. inset,
     margin and border undo the UA [popover] style, which centres and frames
     it; the UA's :not(:popover-open) rule hides it. */
  .tooltip-popover {
    position: fixed;
    inset: auto;
    margin: 0;
    border: none;
    box-sizing: border-box;
    max-width: min(40ch, calc(100vw - 16px));
    max-height: calc(100vh - 16px);
    overflow: hidden;
    padding: 6px 10px;
    white-space: pre-wrap;
    pointer-events: none;
  }
  .tip-title + .tip-body {
    margin-top: 0.6em;
  }
  /* Hanging indent: the marker is a fixed-width column (--tip-marker is
     the longest marker in this body), so wrapped text and a group's
     continuation lines align under the item's text. */
  .tip-line {
    display: flex;
    gap: 0.5ch;
  }
  .tip-marker {
    flex: none;
    min-width: var(--tip-marker, 0);
  }
  .tip-text-cell {
    flex: 1 1 auto;
    min-width: 0;
    overflow-wrap: anywhere;
  }
  /* A blank line in a body keeps one line's height. */
  .tip-text-cell:empty::before {
    content: "\\a0";
  }
  /* The hover format (#556): one label column per hover, right-aligned, so
     the colons line up; a breakdown item hangs from the left edge. */
  .tip-icon,
  .tip-no-entry {
    width: 1.1em;
    height: 1.1em;
    vertical-align: -0.2em;
    margin-right: 0.5ch;
    fill: currentColor;
  }
  .tip-no-entry {
    fill: var(--tip-stop);
  }
  .tip-no-entry.end {
    margin-right: 0;
    margin-left: 0.5ch;
  }
  /* A blocked action is set apart from the title by a blank line. */
  .tip-action.blocked {
    margin-top: 0.6em;
  }
  .tip-attrs {
    display: grid;
    grid-template-columns: max-content minmax(0, 1fr);
    column-gap: 1ch;
    margin-top: 0.6em;
  }
  .tip-attr-label {
    grid-column: 1;
  }
  .tip-attr-value {
    grid-column: 2;
    overflow-wrap: anywhere;
  }
  .tip-attr-item {
    grid-column: 1 / -1;
    padding-left: 4ch;
    text-indent: -2ch;
    overflow-wrap: anywhere;
  }
  .new-badge {
    display: inline-block;
    margin-left: 6px;
    padding: 0 5px;
    border-radius: 8px;
    vertical-align: text-top;
    background: var(--primary-color, #03a9f4);
  }
  .non-smart-badge {
    display: inline-block;
    margin-left: 6px;
    padding: 0 6px;
    border: 1px solid var(--divider-color, #e0e0e0);
    border-radius: 8px;
    vertical-align: middle;
    background: rgba(127, 127, 127, 0.12);
  }
  .appliance-socket-num {
    display: inline-block;
    min-width: 1.5ch;
    text-align: center;
  }
  .appliance-socket-count {
    margin-left: 4px;
  }
  .attr-list {
    margin: 2px 0 0 0;
    padding-left: 16px;
  }
  .structured-table .attr-list {
    padding-left: 14px;
  }
  .link-btn {
    border: none;
    background: none;
    cursor: pointer;
    font: inherit;
    display: inline-flex;
    align-items: center;
    padding: 0 2px;
    vertical-align: middle;
    opacity: 0.15;
    transition: opacity 0.15s ease;
  }
  .link-btn:hover,
  .link-btn:focus-visible {
    opacity: 1;
  }
  /* Sized off em so it tracks whatever font-size is in effect on the
     button -- the base 0.85em on .link-btn above, or the prominent
     1.6rem below in the panel's vacant state -- the way emoji text
     would (#106). */
  .link-icon {
    width: 1em;
    height: 1em;
    fill: var(--ob-icon-colour, currentColor);
    vertical-align: middle;
  }
  .link-btn .link-icon {
    width: 0.85em;
    height: 0.85em;
  }
  /* Debug-only (#246) -- deliberately unlike .link-btn/.entity-link-primary
     (no border, solid fill on hover) so it reads as debug-only rather
     than an ordinary row control: a dashed error-colored outline. Small
     and icon-only at 75% opacity by default (visible without hovering,
     unlike .link-btn's 0.15-until-hover), expanding on hover/focus to
     full opacity plus its "Delete" label via .debug-delete-label below --
     live feedback was that hover-to-reveal-everything read as too easy to
     miss, but a permanently-expanded label read as too prominent for a
     debug-only control sitting in the middle of ordinary row content. */
  .debug-delete-btn {
    display: inline-flex;
    align-items: center;
    gap: 2px;
    border: 1px dashed var(--error-color, #b00020);
    background: none;
    border-radius: 4px;
    cursor: pointer;
    padding: 0 3px;
    vertical-align: middle;
    margin-right: 4px;
    opacity: 0.75;
    transition:
      opacity 0.15s ease,
      background 0.15s ease,
      color 0.15s ease;
  }
  .debug-delete-btn:hover,
  .debug-delete-btn:focus-visible {
    opacity: 1;
    background: var(--error-color, #b00020);
  }
  .debug-delete-icon {
    width: 1em;
    height: 1em;
    fill: currentColor;
    vertical-align: middle;
    flex: none;
  }
  /* Collapsed to zero width by default (icon-only button); max-width is
     the animatable stand-in for width:auto, which transitions don't
     support. */
  .debug-delete-label {
    max-width: 0;
    overflow: hidden;
    white-space: nowrap;
    opacity: 0;
    transition:
      max-width 0.15s ease,
      opacity 0.15s ease;
  }
  .debug-delete-btn:hover .debug-delete-label,
  .debug-delete-btn:focus-visible .debug-delete-label {
    max-width: 50px;
    opacity: 1;
  }
  /* Unlike .link-btn, a create button is always visible rather
     than dim-until-hover -- there's no existing content nearby to declutter
     against (it sits in an otherwise-plain <th>), so it reads as a small
     pill-shaped button rather than an icon affordance. Sticky <th>
     headers -- .th-appliance/.th-uo already center their text
     (see below); the button rides inline beside it rather than needing
     its own layout rule. */
  .structured-table thead .create-btn {
    margin-left: 6px;
    padding: 2px 9px;
    font: inherit;
    vertical-align: middle;
    color: var(--ob-btn-plain-text);
    background: none;
    border: 1px solid currentColor;
    border-radius: 10px;
    cursor: pointer;
    transition: background-color 0.15s ease-out;
  }
  /* Outlined, like the session toolbar: a tint on hover, not a fill. */
  .structured-table thead .create-btn:focus-visible {
    background: color-mix(in srgb, currentColor 14%, transparent);
  }
  @media (hover: hover) {
    .structured-table thead .create-btn:hover {
      background: color-mix(in srgb, currentColor 14%, transparent);
    }
  }
  .link-btn.linked {
    --ob-icon-colour: var(--ob-icon-linked);
  }
  /* Both states prominent/always visible in the central table (the
     .structured-table ancestor guard keeps other .link-btn uses out of it).
     The linked ("unplug") state is a red, unmistakably-"unplug"-shaped glyph
     (.link-icon, fill: currentColor, picking up .link-btn.linked's color:
     var(--error-color) below) rather than a generic ⏏️ emoji (#106), so
     there is no reason to keep it small or dim. */
  .structured-table .link-btn,
  .entity-cards .link-btn {
    opacity: 1;
  }
  .structured-table .link-btn .link-icon,
  .entity-cards .link-btn .link-icon {
    /* rem, not em -- em on font-size resolves against the *parent's*
       computed size (that part of the cascade is correct), but
       devtools showed that parent resolving to only ~9.8px here
       (1.8em -> 17.68px), some local cascade quirk rather than the
       page's real body text size. A bare fixed px would dodge that
       but stop responding to a user's browser/OS accessibility
       text-size setting -- rem keeps that responsiveness (it scales
       with the root font-size, which *does* track those settings)
       while sidestepping whatever's happening in this local chain. */
    width: 1.6rem;
    height: 1.6rem;
  }
  /* The link button is an inline SVG (.link-icon, fill: currentColor)
     rather than an emoji glyph, which browsers always render in full color
     regardless of the CSS color property, so this color rule applies. */
  .structured-table .link-btn:not(.linked),
  .entity-cards .link-btn:not(.linked) {
    --ob-icon-colour: var(--ob-icon-plug);
  }
  /* Nothing available on the other end to plug into right now -- the button stays real-disabled (see the
     ?disabled= binding in _renderLinkButton), so this is a secondary
     visual confirmation of that, not the only signal. */
  .structured-table .link-btn:not(.linked).unavailable,
  .entity-cards .link-btn:not(.linked).unavailable {
    --ob-icon-colour: var(--ob-icon-unavailable);
  }
  /* The box's look (colour, corners, shadow, border, the dark frosting and
     the backdrop) is the "modal-dialog-box" surface, named in each dialog's
     class (surface-styles.ts); this is only its size and spacing. */
  dialog {
    padding: 16px 20px;
    min-width: 360px;
    max-width: 640px;
    min-height: 320px;
    max-height: calc(100vh - 6em);
  }
  /* dialog[open] rather than plain dialog for display:flex -- an
     author-origin rule on the bare element beats the UA stylesheet's
     dialog:not([open]) { display: none } regardless of specificity,
     so plain "display: flex" here kept a closed dialog permanently
     laid out on the page instead of hidden. */
  dialog[open] {
    display: flex;
    flex-direction: column;
  }
  /* Flex item, not the scroll container itself -- .dialog-body scrolls
     so .dialog-actions (a sibling flex item) stays a fixed size and
     gets pinned to the box's bottom edge by flex-grow on the body,
     both when content overflows and when it's shorter than min-height. */
  .dialog-body {
    flex: 1 1 auto;
    min-height: 0;
    overflow-y: auto;
  }
  .dialog-title {
    margin: 0 0 8px 0;
    padding-bottom: 8px;
    border-bottom: 1px solid var(--divider-color, #e0e0e0);
  }
  /* The build in a dialog title in debug mode (#684). */
  .build-stamp {
    margin-left: 0.75em;
  }
  /* A confirm dialog's consequence listing (#300) -- what an irreversible
     action would act on, one bullet per staged group. No explicit color:
     inherits from the dialog's own text color (set per mode by the
     "modal-dialog-box" surface), avoiding a second light/dark pair to keep
     in sync. list-style: none -- the manual "N. " prefix
     each line already carries (panel.ts's _renderConsequenceLines) is the
     only marker needed; a bullet dot would double up with it. white-space:
     pre-wrap (inherited by the <li> children) makes a multi-entry group's
     embedded "\n" and four-space indent for its continuation lines render as
     a real line break and visible indent here, the same way the shared
     tooltip popover renders the same string via its own pre-wrap. */
  .consequence-list {
    margin: 0 0 8px 0;
    padding-left: 20px;
    list-style: none;
    white-space: pre-wrap;
  }
  /* Always the confirm dialog's last line (#300) -- "cannot be undone" is
     never concatenated into the question sentence, so it reads as a
     distinct, unmissable warning regardless of how long the listing above
     it gets. A fixed flex item (flex: 0 0 auto) and a sibling of
     .dialog-body rather than a child of it -- .dialog-body is the
     scrolling region (long listings), so a warning living inside it could
     scroll out of view together with the buttons. As a sibling it stays
     pinned directly above .dialog-actions' separator line, visible
     whenever the buttons are. */
  .irreversible-warning {
    flex: 0 0 auto;
    margin: 8px 0 0 0;
    text-align: center;
  }
  /* Commit's own last line (#301) -- same fixed-sibling
     positioning as .irreversible-warning above (see its own comment), but
     amber rather than red: committing writes real, un-staged changes to
     the live system, not the data loss Flush/Delete's red line warns
     about, so a different colour keeps the two severities visually
     distinct rather than reusing red for something that isn't the same
     kind of destructive. */
  .write-warning {
    flex: 0 0 auto;
    margin: 8px 0 0 0;
    text-align: center;
  }
  .plugged-into {
    margin: 0 0 8px 0;
  }
  .plugged-into-icon {
    width: 1.1em;
    height: 1.1em;
    vertical-align: -0.2em;
    margin-right: 0.5ch;
    fill: currentColor;
  }
  .entity-id {
    margin: 12px 0 0 0;
    padding: 0;
    list-style: none;
  }
  .entity-id li {
    margin: 2px 0;
  }
  .entity-id .id-row {
    margin-top: 22px;
    padding-top: 6px;
    border-top: 1px solid var(--divider-color, #e0e0e0);
  }
  /* The Smart Device's link to its Home Assistant page (#522) sits last in
     the details list, at the right edge, but keeps the dialog's own font:
     its class is the Dialog field note's, not the list's metadata size. */
  .entity-id .ha-device-link {
    text-align: right;
  }
  /* An Appliance's "Home Assistant items" kebab (#599): straight after the name
     in its edit dialog's title. A plain button that reads as the dots alone,
     dropped so the dots sit on the text rather than above it. */
  .ha-items-wrap {
    display: inline-block;
    margin-left: 0.2em;
    vertical-align: -0.25em;
  }
  .ha-items-btn {
    display: inline-flex;
    align-items: center;
    padding: 0;
    border: 0;
    background: none;
    font: inherit;
    cursor: pointer;
  }
  .ha-items-btn:disabled {
    cursor: default;
  }
  .ha-items-icon {
    width: 1em;
    height: 1em;
    fill: currentColor;
  }
  /* The Home Assistant items dialog: its title and prompt stay put and only
     the list scrolls. It is as tall as its list, where other dialogs keep a
     minimum height. */
  .ha-items-dialog {
    min-height: 0;
  }
  .ha-items-head {
    flex: none;
  }
  /* The padding holds the rows' clickable room, which spills past their
     text, so a list that fits has nothing to scroll or bounce. */
  .ha-items-scroll {
    flex: 1 1 auto;
    min-height: 0;
    overflow-y: auto;
    overflow-x: hidden;
    padding: 4px;
  }
  /* The list and each group stack their rows with a gap, and a row stretches
     across, so the whole line is what is hovered and pressed. */
  .ha-items-scroll,
  .ha-items-group {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .ha-items-prompt {
    margin: 0 0 4px;
  }
  /* One item: its name, then the logo, the whole row a link. Under a domain
     heading the items are indented; the clickable text's own margin is
     already taken, so the indent is added to it. */
  .ha-item {
    display: flex;
    align-items: center;
  }
  .ha-items-group-heading {
    margin: 8px 0 0;
  }
  .ha-items-group .ha-item {
    margin-left: calc(1.5em - 3px);
  }
  /* The logo is drawn in the colour a link has, as the logo links elsewhere
     are, which a button's inherited colour would lose. */
  .ha-item .ha-icon {
    margin-left: 0.4em;
    fill: LinkText;
  }
  /* The Home Assistant logo after the link's text, and alone as a link on a
     line naming a Smart Device (#522): it takes the link's colour, so all
     match. */
  .ha-icon {
    width: 1.1em;
    height: 1.1em;
    margin-left: 0.3em;
    vertical-align: -0.2em;
    fill: currentColor;
  }
  /* A logo-only link sits right after its line's text, or, on the Smart
     Device edit dialog's title, at the dialog's right edge (#522). */
  .ha-device-icon-link.edge {
    float: right;
  }
  /* The gap before an inline logo is a real space, widened: it collapses
     where the line wraps, as a margin would not. */
  .ha-gap {
    word-spacing: 1.55em;
  }
  .ha-device-icon-link .ha-icon {
    margin-left: 0;
  }
  /* The About dialog (#691): details table and links, sized to content. */
  .about-dialog {
    min-height: 0;
  }
  .about-details {
    display: grid;
    grid-template-columns: auto 1fr;
    gap: 6px 16px;
    margin: 0 0 16px;
  }
  .about-details dd {
    margin: 0;
  }
  .about-links {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .about-links-heading {
    margin: 0;
  }
  .about-link {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    width: fit-content;
    color: var(--ob-btn-plain-text);
  }
  .about-ext-icon {
    width: 1.05em;
    height: 1.05em;
    fill: currentColor;
    flex: none;
  }
  /* The device dialog's Sockets list (#449): one line per socket, its Edit
     button pushed to the right edge. */
  .socket-list {
    margin: 12px 0 0 0;
  }
  .socket-list p {
    margin: 0 0 4px 0;
  }
  .socket-list ul {
    margin: 0;
    padding: 0;
    list-style: none;
  }
  .socket-list-line {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 4px 0;
  }
  /* The meter's space is held on an unmetered socket too, so every
     line's label starts in the same column. */
  .socket-list-meter {
    flex: none;
    width: 1em;
    display: inline-flex;
  }
  .socket-list-occupant {
    flex: 1 1 auto;
  }
  .edit-field {
    display: flex;
    flex-direction: column;
    gap: 2px;
    margin: 8px 0;
  }
  .edit-field.dependent {
    margin-left: 16px;
    padding-left: 10px;
    border-left: 2px solid var(--divider-color, #e0e0e0);
  }
  /* Room/CO filter dropdowns (#99) -- one per row, the select to the right
     of its label, each an .edit-field internally so they reuse its styling
     below unchanged; only their shared layout is new. */
  .link-filters {
    display: grid;
    grid-template-columns: max-content minmax(0, 1fr);
    align-items: center;
    gap: 6px 8px;
  }
  .link-filters .edit-field {
    display: contents;
  }
  .edit-field input,
  .edit-field select {
    font: inherit;
    padding: 6px 8px;
    border: 1px solid var(--divider-color, #e0e0e0);
    border-radius: 4px;
    background: var(--card-background-color, #fff);
    color: inherit;
  }
  .area-hint {
    margin: 0;
  }
  .create-appliance-type-traits {
    display: flex;
    flex-direction: column;
    gap: 4px;
    margin-top: 8px;
  }
  .create-appliance-type-dialog .choice-row {
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .manage-appliance-types-table {
    border-collapse: collapse;
    width: 100%;
  }
  .manage-appliance-types-table th,
  .manage-appliance-types-table td {
    text-align: left;
    padding: 4px 8px;
    border-bottom: 1px solid var(--divider-color, #e0e0e0);
  }
  .manage-appliance-types-table thead th {
    border-bottom: 2px solid var(--divider-color, #e0e0e0);
  }
  .dialog-actions {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 16px;
    padding-top: 8px;
    border-top: 1px solid var(--divider-color, #e0e0e0);
  }
  /* The unsaved-changes line in an edit dialog's action row (#555): sits at
     the left edge while Cancel and Save stay at the right, and wraps before
     either button shrinks. */
  .dirty-note {
    margin: 0 auto 0 0;
  }
  /* As HA's dialogs: Cancel and Close are plain (coloured text, no
     outline), the last button is the filled main action. */
  .dialog-actions button {
    flex: none;
    font: inherit;
    padding: 6px 14px;
    border: 1px solid transparent;
    border-radius: 4px;
    background: none;
    color: var(--ob-btn-plain-text);
    cursor: pointer;
    transition: background-color 0.15s ease-out;
  }
  .dialog-actions button:last-of-type:not(:disabled) {
    background: var(--ob-btn-main);
    color: var(--ob-btn-on-fill);
  }
  /* Same specificity as button:last-of-type above -- wins only because
     it is declared after it, since the destructive action (Unplug) is
     sometimes itself the last button in the row (e.g. the multi
     dialog, or an occupied CO Socket's unplug-only confirm). */
  .dialog-actions button.danger:not(:disabled) {
    background: var(--ob-btn-danger);
    color: var(--ob-btn-on-fill);
  }
  /* Same reasoning as button.danger above -- Commit's own confirm dialog
     (#301 follow-up) needs green, not button:last-of-type's default blue.
     The last-button, danger and go colours are for enabled buttons only:
     a disabled one is a grey block, as in HA. */
  .dialog-actions button.go:not(:disabled) {
    background: var(--ob-btn-go);
    color: var(--ob-btn-on-fill);
  }
  .dialog-actions button:disabled {
    background: var(--ob-btn-disabled-fill);
    color: var(--ob-btn-disabled-text);
    cursor: default;
  }
  /* The control a dialog opens on (its \`autofocus\` one) always shows its focus
     ring. The browser draws a ring for keyboard focus only, and a dialog the
     mouse opened would show none, so the ring looked different each time. */
  dialog [autofocus]:focus {
    outline: 2px solid var(--primary-color, #03a9f4);
    outline-offset: 1px;
  }
  /* Hover darkens a filled button and tints a plain one, only where there
     is a pointer, so a tap does not leave a button in its hover colour. */
  @media (hover: hover) {
    .dialog-actions button:not(:disabled):hover {
      background: var(--ob-btn-plain-hover);
    }
    .dialog-actions button:last-of-type:not(:disabled):hover {
      background: var(--ob-btn-main-hover);
    }
    .dialog-actions button.danger:not(:disabled):hover {
      background: var(--ob-btn-danger-hover);
    }
    .dialog-actions button.go:not(:disabled):hover {
      background: var(--ob-btn-go-hover);
    }
    .menu-btn:hover,
    .main-filter-open:hover,
    .main-filter-close:hover {
      background: var(--ob-btn-icon-hover);
    }
    .plain-btn:not(:disabled):hover {
      background: var(--ob-btn-plain-hover);
    }
  }
  /* A button inside a dialog's body (Tick all, Untick all, a socket's
     Edit): plain, like Cancel. */
  .plain-btn {
    font: inherit;
    padding: 4px 10px;
    border: 1px solid transparent;
    border-radius: 4px;
    background: none;
    color: var(--ob-btn-plain-text);
    cursor: pointer;
    transition: background-color 0.15s ease-out;
  }
  .plain-btn:disabled {
    color: var(--ob-btn-disabled-quiet);
    cursor: default;
  }
  .link-candidates {
    list-style: none;
    margin: 8px 0;
    padding: 0;
    max-height: 340px;
    overflow-y: auto;
  }
  .no-candidates {
    margin: 0;
  }
  .link-candidates li {
    margin: 4px 0;
  }
  .link-candidates label {
    display: flex;
    align-items: center;
    gap: 6px;
  }
  /* #424: a CO's picker draws its Unmanaged Outlets and its other sockets as two
     lists, an empty one with its heading and a line saying so. Stacked by
     default; side by side, in a wider dialog, when the panel is wide enough.
     Each list scrolls on its own. */
  .link-lists {
    display: grid;
    grid-template-columns: 1fr;
    gap: 8px 20px;
  }
  .link-lists.side-by-side {
    grid-template-columns: 1fr 1fr;
    align-items: start;
  }
  dialog.link-dialog.side-by-side {
    width: min(900px, calc(100vw - 6em));
    max-width: none;
  }
  .link-list-title {
    margin: 4px 0 0 0;
  }
  .candidate-group {
    margin: 4px 0;
  }
  .candidate-group-label {
    margin-bottom: 2px;
  }
  .candidate-group-items {
    list-style: none;
    margin: 0;
    padding-left: 16px;
  }
  /* The "Appliances from Socket names" dialog (#394): wider than the other
     dialogs, its .dialog-body scrolling the table. The Tick all / Untick all
     row and the count sit above the table. The "Wall Sockets for Smart
     Devices" dialog shares this width, the toolbar with its own Tick all /
     Untick all, and the table and field classes below. */
  .from-names-dialog,
  .wall-batch-dialog {
    width: fit-content;
    max-width: calc(100vw - 4em);
  }
  /* Only the table scrolls: the title and the counts stay in view above it,
     with the sticky column headings pinned to the top of the scrolling
     region. If .dialog-body scrolled instead, the title and counts would
     scroll away while the headings stayed. */
  .from-names-dialog .dialog-body,
  .wall-batch-dialog .dialog-body {
    display: flex;
    flex-direction: column;
    overflow-y: hidden;
  }
  .from-names-scroll {
    flex: 1 1 auto;
    min-height: 0;
    overflow-y: auto;
  }
  /* The Export dialog (#532): the format radios sit in a plain fieldset. */
  .export-formats {
    border: none;
    margin: 0 0 8px 0;
    padding: 0;
  }
  .export-formats legend {
    padding: 0;
    margin-bottom: 4px;
  }
  .export-notice {
    margin: 8px 0 0 0;
  }
  .from-names-toolbar {
    display: flex;
    align-items: center;
    gap: 8px;
    margin: 0 0 8px 0;
  }
  .from-names-counts {
    margin-left: auto;
  }
  .from-names-table {
    border-collapse: collapse;
  }
  /* The Appliance name column: as wide as a name needs, not as wide as the
     dialog; its heading, slug and notes wrap inside it. */
  .from-names-col-name {
    width: 40ch;
    max-width: 40ch;
  }
  /* A row's note sits on its own line beneath it, across the name and HA
     name columns; the row above drops its bottom rule so the two read as
     one. */
  .from-names-has-note td:not(.from-names-integration) {
    border-bottom: none;
  }
  .from-names-note-row .from-names-note {
    margin: 0;
  }
  .from-names-table th,
  .from-names-table td {
    text-align: left;
    vertical-align: top;
    padding: 4px 8px;
    border-bottom: 1px solid var(--divider-color, #e0e0e0);
  }
  .from-names-table thead th {
    position: sticky;
    top: 0;
    z-index: 1;
    background: #fff;
    border-bottom: 2px solid var(--divider-color, #e0e0e0);
  }
  .from-names-integration {
    white-space: nowrap;
  }
  .from-names-name {
    width: 100%;
    box-sizing: border-box;
    min-width: 12ch;
  }
  /* Read-only: plain text. Editable (its row is ticked): a boxed field in
     the accent colour, so the change is unmistakable. */
  .from-names-name[readonly] {
    border: 1px solid transparent;
    background: transparent;
    color: inherit;
  }
  .from-names-name:not([readonly]) {
    border: 2px solid var(--primary-color, #03a9f4);
    border-radius: 4px;
    background: #fff;
    color: inherit;
    padding: 3px 6px;
  }
  /* A ticked row's radio group (#395): one option per line, in smaller text,
     each option's label wrapping inside its own line. */
  .wall-batch-options {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 2px;
  }
  .wall-batch-options .from-names-name {
    align-self: stretch;
  }
  /* The filter bar every choosing dialog has (#485): any further controls
     the dialog adds come first, and the text input sits below them. */
  .dialog-filter {
    display: flex;
    flex-direction: column;
    gap: 8px;
    align-items: flex-start;
  }
  .dialog-filter-input {
    min-width: 16ch;
    box-sizing: border-box;
    border: 1px solid var(--divider-color, #9e9e9e);
    border-radius: 4px;
    background: #fff;
    color: inherit;
    padding: 3px 6px;
  }
  .from-names-name:not([readonly]):focus {
    outline: 2px solid var(--primary-color, #03a9f4);
    outline-offset: 1px;
  }
  /* The slug of the name, the part of the entity_id it supplies: read-only, and
     monospace so it can be read character by character and copied. */
  .from-names-slug {
    margin: 2px 0 0 0;
    overflow-wrap: anywhere;
    user-select: text;
  }
  .from-names-note {
    margin: 2px 0 0 0;
  }
  .from-names-error {
    display: flex;
    align-items: flex-start;
    gap: 4px;
  }
  .from-names-error-icon {
    flex: 0 0 auto;
    width: 1.2em;
    height: 1.2em;
    fill: currentColor;
  }
  /* A ticked row that keeps Apply disabled -- also marked by its note. */
  .from-names-blocked td:not(.from-names-integration) {
    background: rgba(176, 0, 32, 0.08);
  }
  .candidate-note,
  .candidate-context {
    margin: 0 0 0 24px;
  }
  .link-row-error {
    margin: 2px 0 0 24px;
  }
  .structured-table {
    width: auto;
    margin: 0 auto;
  }
  .structured-table thead th {
    position: sticky;
    top: 0;
    z-index: 5;
    background: #fff;
    border-bottom: 2px solid var(--divider-color, #e0e0e0);
  }
  /* The plug-vs-socket-cluster split sits in the two dedicated
     .th-connection headers between the flanking entities (below), one
     identical plug+unplug pair each (#109). The regional socket icon stays
     local to the entity it actually describes -- pinned to the extreme left
     edge of the Smart device/Unmanaged Outlet headers that own it, not shared
     into the Connection columns. */
  .structured-table thead .th-appliance {
    text-align: center;
    vertical-align: middle;
    min-width: 14ch;
  }
  /* #167: column-width floors, paired with the matching
     .appl-cell/.co-cell/.uo-cell/.connection-cell floors below --
     placeholders, to be checked against real seed data (longest appliance
     name, longest CO alias/MAC+location line, longest uo name).
     Deliberately scoped to the columns/cells themselves, not
     .pane-side/.pane-main (see the comments on those two rules) -- a fixed
     or min-width wrapper there causes a visible gap around narrower content,
     and can push a side pane off-screen. */
  .structured-table thead .th-co {
    min-width: 22ch;
  }
  .structured-table thead .th-uo {
    min-width: 16ch;
  }
  .structured-table thead .th-connection {
    min-width: 3em;
  }
  /* #167: the co-table's column-linking tint -- painted per cell, since the
     table itself carries no background. Cards carry no tint. */
  .co-table .th-appliance,
  .co-table .appl-cell {
    background-color: var(--column-tint-appliance);
  }
  .co-table .th-uo,
  .co-table .uo-cell {
    background-color: var(--column-tint-uo);
  }
  /* #140: each content header stacks its label (or icon+label .th-row) over
     the column's total, centered. display:flex must live on this wrapper,
     never on the <th> itself -- see the .th-row comment just below for why.
     min-height (not on the <th> -- box-sizing/min-height set directly on a
     sticky <th> render with zero effect on this table's auto layout) lives
     here instead, since the <th>'s own rendered height in auto table layout
     is driven by its content's natural size -- growing the wrapper genuinely
     grows the cell. justify-content: center re-centers the two stacked lines
     within that taller box (align-items above only centers the column's
     *cross* axis, i.e. horizontally, for a flex-direction: column
     container). */
  .structured-table thead .th-stack {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 2px;
    min-height: var(--structured-header-min-height);
    box-sizing: border-box;
  }
  /* display:flex must live on this inner wrapper, never on the <th>
     itself -- a <th>/<td> with its own display overridden away from
     table-cell stops sizing to the table's real column width in some
     browsers (its border-bottom then only wraps the flex content's
     shrink-to-fit size instead of the full column), which is exactly
     the "broken-looking" header border a live check caught. */
  .structured-table thead .th-row {
    display: flex;
    align-items: center;
    gap: 6px;
  }
  /* min-height only when .th-row is the <th>'s OWN direct wrapper (the
     isolated tables' New-button row, and .th-connection's icon row) --
     scoped with a direct-child selector rather than the plain
     .structured-table thead .th-row rule above, so a floor applied here
     can't stack on top of some other nested .th-row a future header adds
     inside .th-stack and overshoot every other column's height.
     th-co/th-uo don't nest a .th-row inside .th-stack today (each
     is a single <span> directly in .th-stack), but the direct-child scope
     stays as a guard against reintroducing that stacking bug later. */
  .structured-table thead th > .th-row {
    min-height: var(--structured-header-min-height);
    box-sizing: border-box;
  }
  .structured-table thead .th-content {
    flex: 1 1 auto;
    text-align: center;
  }
  /* Both icons (plug + unplug) render together, identically, in both
     Connection headers -- see connectionHeaderIcons in
     panel.ts. Equal content in both columns keeps their
     auto-computed widths equal too. */
  .structured-table thead .th-connection .th-row {
    justify-content: center;
    gap: 3px;
  }
  /* Muted blue-grey/red-grey rather than flat neutral grey, hinting at
     the same plug/unplug color semantics the row-level .link-btn icons
     use (var(--primary-color)/var(--error-color)), without the header
     icons competing for attention the way the full-strength row icons do
     color-mix() picks up whatever HA theme is
     active rather than a hardcoded pair; the 55% blend is a starting
     point to eyeball live, not a measured constant. */
  .structured-table thead .th-connection .th-icon.plug {
    --ob-icon-colour: color-mix(in srgb, var(--ob-icon-plug) 55%, var(--ob-icon-quiet));
  }
  .structured-table thead .th-connection .th-icon.unplug {
    --ob-icon-colour: color-mix(in srgb, var(--ob-icon-linked) 55%, var(--ob-icon-quiet));
  }
  .th-icon {
    width: 1.1em;
    height: 1.1em;
    fill: var(--ob-icon-colour, currentColor);
    vertical-align: middle;
  }
  .structured-table td,
  .structured-table th {
    border-bottom: none;
  }
  /* #109: narrow, icon/button-only columns -- tighter padding than the
     content columns either side of them. */
  .structured-table td.connection-cell {
    text-align: center;
    vertical-align: middle;
    padding: 8px 4px;
    min-width: 3em;
  }
  .structured-table td.uo-cell {
    vertical-align: middle;
    min-width: 16ch;
  }
  /* #535: every cell of the central table chooses its vertical alignment, so
     a socket's own column sits level with the Appliance beside it. */
  .structured-table td.socket-cell {
    vertical-align: middle;
  }
  .structured-table .row-shade {
    background: rgba(127, 127, 127, 0.06);
  }
  .structured-table .appl-cell {
    text-align: right;
    vertical-align: middle;
    min-width: 14ch;
  }
  /* #308: left-justified -- not docked rightward toward the co-connection
     button the way .appl-cell still docks toward its own connection button.
     Since text-align is the same direction the
     manufacturer:model/MAC-or-alias lines already read in, no inline-block
     wrapper is needed to keep them reading left-to-right independently of
     the td's own alignment. */
  .structured-table .co-cell {
    text-align: left;
    min-width: 22ch;
    /* This cell is often rowspan'd across several socket rows (one
       device, several sockets) -- vertically centering it within that
       span reads better than pinning it to the top of the tallest
       socket-row stack, and costs nothing when it isn't spanned. */
    vertical-align: middle;
  }
  /* #510: the table's device box -- the identity beside the "plugged into"
     text. The grid sits on this inner div, never the td; the gap is the
     invisible separator. */
  .co-box {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    column-gap: 12px;
  }
  .co-box-model {
    margin-top: 2px;
  }
  .co-box-delete {
    margin-bottom: 2px;
  }
  /* Read top to bottom, toward the PCO's plug button's column. The
     inline-size cap (vertical here) wraps a long host name into a second
     column instead of making a one-socket box very tall. */
  .co-box-plugged {
    writing-mode: vertical-rl;
    max-inline-size: 12em;
    align-self: center;
  }
  .co-alias {
    margin-top: 2px;
  }
  .card-model {
    margin-left: 4px;
  }
  /* A name that opens something (an entity's own name, or a name in a
     dialog) is the "clickable text" look (#156), named in the button's class
     (control-styles.ts). A name that is held is hover-only and is no button. */
  .meter-icon {
    width: 1em;
    height: 1em;
    fill: currentColor;
    vertical-align: middle;
  }
  /* #308: a socket row's icon/appliance/connection cells are short by
     nature -- tighter than the default td padding keeps the box "as
     short as sensible". Excludes .co-cell: that's the rowspan'd device-
     identity cell, which sits beside these rows but isn't one of them,
     and needs its normal two-line padding regardless of how many socket
     rows it spans. Likewise .uo-cell and .co-connection, which sit in
     the first socket row's <tr> but are rowspan'd across several rows. */
  .structured-table
    tr.socket-row
    > td:not(.co-cell):not(.uo-cell):not(.co-connection) {
    padding-top: 4px;
    padding-bottom: 4px;
  }
  /* Groups one CO's own Smart device content -- its icon column (one cell
     per socket row) plus its identity cell (.co-cell, rowspan'd beside
     them, or the lone cell when there are no sockets) -- into a single
     visual box, distinguishing it from sibling COs sharing the same Unmanaged
     Outlet group. No line divides the icon column from .co-cell: the icon
     cell only gets the box's own LEFT edge (.co-box-left), .co-cell only
     gets the box's own RIGHT edge (.co-box-right); neither declares the
     shared inner edge, so nothing is there to collapse into a visible line.
     The 0-socket case has no separate icon cell, so its lone identity cell
     takes both classes. Top only on each CO's first row, bottom only on its
     last -- border-collapse: collapse (set on the table) merges the shared
     edges between adjacent cells in the set into one continuous line. */
  .structured-table .co-box-left {
    border-left: 1px solid var(--divider-color, #e0e0e0);
  }
  .structured-table .co-box-right {
    border-right: 1px solid var(--divider-color, #e0e0e0);
  }
  .structured-table .co-box-top {
    border-top: 1px solid var(--divider-color, #e0e0e0);
  }
  .structured-table .co-box-bottom {
    border-bottom: 1px solid var(--divider-color, #e0e0e0);
  }
  .structured-table .appliance-box-cell {
    background: rgba(127, 127, 127, 0.04);
  }
  /* Tethers a Connection column's button to the content it belongs to
     (#109 follow-up) without widening a box or cell to swallow this
     whole narrow column -- a short stub in the same colour as the box
     border, reading as the neighbouring content reaching out to "its"
     button rather than the button looking orphaned in its own column.
     Each of these cells only ever has one leader, so the simple fix is
     docking the *whole cell's* content to the edge that leader needs to
     touch (padding zeroed on that side too) -- centering the group, as
     plain text-align:center would, leaves a gap between the leader and
     the edge it's meant to reach. */
  .structured-table td.co-connection {
    text-align: left;
    white-space: nowrap;
    padding-left: 0;
  }
  .structured-table td.socket-connection {
    text-align: right;
    white-space: nowrap;
    padding-right: 0;
  }
  .structured-table .connection-leader {
    display: inline-block;
    width: 16px;
    height: 1px;
    vertical-align: middle;
    background: var(--divider-color, #e0e0e0);
  }
  .structured-table .connection-leader.before {
    margin-right: 2px;
  }
  .structured-table .connection-leader.after {
    margin-left: 2px;
  }
  /* #424: a copy of a host, repeated above a CO in a lower band so a chain
     stays adjacent. Faded, italic, with a dashed outline in place of the live
     rows' solid box: it reads as context, and nothing
     in it is interactive (its cells are inert). The Unmanaged Outlet cell on
     its first row is left alone, since that cell is live. */
  .structured-table tr.copy-row > td:not(.uo-cell) {
    opacity: 0.55;
  }
  /* The dashes are painted as backgrounds, not dashed borders, so they draw
     the same in every browser: a dashed border in a collapsed-border table
     is painted per cell by each engine in its own way. Each edge class
     contributes one layer; the borders themselves are off, so the live row's
     solid top border wins where a copy meets it. */
  .structured-table tr.copy-row {
    --dash-v: repeating-linear-gradient(
      to bottom,
      var(--divider-color, #e0e0e0) 0 4px,
      transparent 4px 8px
    );
    --dash-h: repeating-linear-gradient(
      to right,
      var(--divider-color, #e0e0e0) 0 4px,
      transparent 4px 8px
    );
  }
  .structured-table tr.copy-row .co-box-left,
  .structured-table tr.copy-row .co-box-right,
  .structured-table tr.copy-row .co-box-top,
  .structured-table tr.copy-row .co-box-bottom {
    border: none;
    background-repeat: no-repeat;
    background-size:
      1px 100%,
      1px 100%,
      100% 1px,
      100% 1px;
    background-position:
      left top,
      right top,
      left top,
      left bottom;
    background-image:
      var(--dash-left, none), var(--dash-right, none), var(--dash-top, none),
      var(--dash-bottom, none);
  }
  .structured-table tr.copy-row .co-box-left {
    --dash-left: var(--dash-v);
  }
  .structured-table tr.copy-row .co-box-right {
    --dash-right: var(--dash-v);
  }
  .structured-table tr.copy-row .co-box-top {
    --dash-top: var(--dash-h);
  }
  .structured-table tr.copy-row .co-box-bottom {
    --dash-bottom: var(--dash-h);
  }
  /* #424: the power source at the top of a chained CO's card, beneath the host
     it hangs from: small, italic and grey, so it reads as background. */
  .power-source {
    display: block;
  }
  .hosting-mark {
    margin-right: 4px;
  }
  /* #424: an Appliance plugged straight into an Unmanaged Outlet -- a straight
     line across the Smart devices & Sockets column, between the Appliance's
     connection button and the outlet's own cell. */
  .structured-table tr.direct-row > td:not(.uo-cell) {
    padding-top: 4px;
    padding-bottom: 4px;
  }
  .structured-table td.direct-line-cell {
    padding-left: 0;
    padding-right: 0;
    vertical-align: middle;
  }
  .structured-table .direct-line {
    height: 1px;
    background: var(--divider-color, #e0e0e0);
  }
  .structured-table tr.section-header td {
    text-align: center;
    background: var(--secondary-background-color, rgba(127, 127, 127, 0.08));
    border-bottom: 1px solid var(--divider-color, #e0e0e0);
  }
  /* #308: flex + width:100% + its own justify-content:center, not
     inline-flex relying on the td's inherited text-align:center -- a
     shrink-to-fit button leaves dead space on either side of it within the
     td, and that dead space would carry a DIFFERENT title (the section's
     counts) than hovering the button itself (the collapse/expand
     instruction) -- undiscoverable, since the visible label was never the
     thing showing the counts. Filling the whole cell with one element makes
     the hoverable area and the clickable area the same area, carrying one
     merged title (see
     _renderSectionCollapseToggle/_renderCardBandGroupToggle). The label
     still lives inside the button, widening the click target to cover it,
     not just the chevron icon. */
  .section-collapse-btn {
    border: none;
    background: none;
    padding: 0;
    cursor: pointer;
    display: flex;
    width: 100%;
    justify-content: center;
    align-items: center;
    gap: 6px;
  }
  /* Disabled while the main filter has text (#529): the label stays readable,
     only the chevron dims. */
  .section-collapse-btn:disabled {
    cursor: default;
  }
  .section-collapse-btn:disabled .collapse-icon {
    opacity: 0.4;
  }
  /* Toggle plus its separate "i" button (#312): the ::before spacer is as
     wide as the "i", so the toggle's label stays centred in the header
     cell. Both the "i" and the spacer are dropped where the pointer can
     hover -- the toggle's own tooltip already shows the counts there. */
  .section-toggle-row {
    display: flex;
    align-items: center;
    width: 100%;
  }
  .section-toggle-row::before {
    content: "";
    flex: none;
    width: 24px;
  }
  .section-toggle-row .section-collapse-btn {
    flex: 1 1 auto;
    width: auto;
  }
  /* A real 24x24 box (WCAG 2.5.8) with a small, raised, italic serif
     glyph, matching the headings' superscript cue. */
  .info-btn {
    flex: none;
    appearance: none;
    border: none;
    background: none;
    padding: 0;
    min-width: 24px;
    min-height: 24px;
    display: inline-flex;
    align-items: flex-start;
    justify-content: center;
    vertical-align: middle;
    margin-left: 2px;
    padding-top: 3px;
    color: inherit;
    opacity: 0.6;
    cursor: help;
  }
  .info-btn.before-host {
    margin-left: 0;
    margin-right: 2px;
  }
  .section-toggle-row .info-btn {
    margin-left: 0;
  }
  /* Inside a card-line flex container (gap: 4px 8px), offset the 8px
     column gap so the "i" sits 2px from its host and 8px from the next
     control. */
  .entity-card .card-line > .info-btn {
    margin-left: -6px;
  }
  .info-btn:hover,
  .info-btn:focus-visible {
    opacity: 1;
  }
  @media (hover: hover) and (pointer: fine) {
    .info-btn,
    .dialog-link.held .info-cue,
    .section-toggle-row::before {
      display: none;
    }
  }
  .collapse-icon {
    width: 1em;
    height: 1em;
    fill: currentColor;
    vertical-align: middle;
  }
  /* Header menu button (#403) -- reuses .section-collapse-btn's borderless,
     color: inherit, inline-flex base, but icon-only: no label span sits next
     to a compact glyph in the header bar the way the collapse toggles' text
     labels do inline in a table row. The 24px box keeps it a real touch
     target (WCAG 2.5.8). */
  /* The filter icon beside it (#529) looks the same, under its own class so
     a query for the menu button cannot find it. */
  .menu-btn,
  .main-filter-open {
    border: none;
    background: none;
    padding: 0;
    min-width: 36px;
    min-height: 36px;
    border-radius: 50%;
    transition: background-color 0.15s ease-out;
    cursor: pointer;
    color: inherit;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }
  .menu-icon {
    width: 1.4em;
    height: 1.4em;
    fill: currentColor;
    vertical-align: middle;
  }
  /* The menu itself: a plain positioned box under the button, right-aligned,
     not a <dialog>, so it is not modal and its tooltip stays visible (#312).
     z-index sits above the sticky table headers (5) and, with the
     tooltip popover (20), above everything else in the panel. Surface and
     text colours are the dialogs' own, with their dark overrides below. */
  .menu-wrap,
  .main-filter-wrap {
    position: relative;
  }
  .menu-list {
    position: absolute;
    top: 100%;
    right: 0;
    z-index: 20;
    box-sizing: border-box;
    min-width: 260px;
    max-width: min(360px, calc(100vw - 16px));
    margin-top: 4px;
    padding: 6px;
    border-radius: 8px;
    background: #fff;
    color: inherit;
    box-shadow: 0 4px 24px rgba(0, 0, 0, 0.2);
  }
  .menu-list[hidden] {
    display: none;
  }
  /* A heading is a label, never a button. */
  .menu-heading {
    display: flex;
    align-items: center;
    gap: 8px;
    margin: 0;
    padding: 6px 8px 2px;
  }
  .menu-entry {
    display: flex;
    align-items: center;
    gap: 8px;
    width: 100%;
    padding: 6px 8px;
    border: none;
    border-radius: 4px;
    background: none;
    font: inherit;
    color: inherit;
    text-align: left;
    cursor: pointer;
  }
  .menu-entry.indented {
    padding-left: 24px;
  }
  /* The same tint as .choice-row (#173): light on hover or keyboard focus. */
  .menu-entry:hover,
  .menu-entry:focus-visible {
    background: color-mix(in srgb, var(--primary-color, #03a9f4) 12%, transparent);
  }
  .menu-entry-icon {
    flex: none;
    width: 1.2em;
    height: 1.2em;
    fill: currentColor;
  }
  .menu-separator {
    margin: 6px 0;
    border: none;
    border-top: 1px solid var(--divider-color, #e0e0e0);
  }
  /* #140: nothing else signals that a cell carries a hover tooltip at all.
     Applied to the three column-header labels, whose titles are counts --
     not a repo-wide sweep, other titles (e.g. edit-pencil buttons) are
     already self-evident from their icon. cursor: help because these labels
     do nothing when clicked. */
  .section-count-tooltip {
    cursor: help;
  }
  /* The superscript "i" after a column heading or a held dialog mention
     (.dialog-link.held): the visible cue that it has a tooltip (#312). */
  .info-cue {
    margin-left: 2px;
    opacity: 0.6;
  }
  /* #323: a collapsed section's rows stay in the DOM and are hidden with
     visibility: collapse on their <tbody>, not display: none -- collapse
     removes the rows' height while their cells still count towards the
     column widths, so the table does not change width as sections open
     and close. Probed on desktop Chrome/Firefox and the HA Android app.
     Known failure case: a cell in a visible row spanning into collapsed
     rows; every rowspan here sits inside one <tbody>, which is the
     collapse unit, and panel.dom.test.ts guards that. */
  .structured-table tbody.collapsed {
    visibility: collapse;
  }
  .structured-table .section-spacer td {
    height: 24px;
    padding: 0;
    border: none;
    /* An explicit background on the co-table's spacer td: the co-table's
       per-cell tint means an untinted spacer td is already the plain :host
       background, so this is a no-op kept to avoid touching the hand-synced
       dark-mode pairs (#166). It paints the plain :host background (same
       literal #fff as :host's own default a few lines up, not a CSS var --
       this component's dark-mode override below is a hardcoded literal too,
       the dev-only :host([data-theme]) toggle needs every surface color paired
       that way, see its own comment). Dark-mode pairing lives in the dark-mode
       blocks below, not here. */
    background: #fff;
  }
  /* Three low-key tints of the same blue as --primary-color, rather than
     three unrelated hues -- keeps the section headers visually part of
     the same UI, just distinguishable from one another. */
  .structured-table tr.section-header.section-full td,
  .entity-cards .card-section-header.section-full {
    background: rgba(3, 169, 244, 0.26);
  }
  .structured-table tr.section-header.section-partial td,
  .entity-cards .card-section-header.section-partial,
  .entity-cards .card-section-header.section-in-use {
    background: rgba(3, 169, 244, 0.16);
  }
  .structured-table tr.section-header.section-orphan td,
  .entity-cards .card-section-header.section-orphan,
  .entity-cards .card-section-header.section-isolated {
    background: rgba(3, 169, 244, 0.08);
  }
  /* #320: the narrow tier's Smart Devices cards. A bordered box per
     device with a gap below; no row shading, the border separates them. */
  .entity-cards {
    display: flex;
    flex-direction: column;
    gap: 8px;
    /* Capped and centred: on a wide phone an uncapped card stretches
       until each line's button sits far from its text (live review). The
       section headers share the cap, so headers and cards line up. */
    max-width: 480px;
    margin-inline: auto;
  }
  .entity-card {
    border: 1px solid var(--divider-color, #e0e0e0);
    border-radius: 8px;
    padding: 8px;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .entity-card .card-line {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 4px 8px;
  }
  /* Mirrors the table: the Appliance side reads left to right from its
     plug button; the Unmanaged Outlet side is right-aligned with its button at
     the right edge. Subtle rules divide the device, its sockets and its
     Unmanaged Outlet. */
  .co-card .card-identity {
    padding-bottom: 6px;
    border-bottom: 1px solid var(--divider-color, rgba(127, 127, 127, 0.35));
  }
  .co-card .uo-line {
    justify-content: flex-end;
    text-align: right;
    padding-top: 6px;
    border-top: 1px solid var(--divider-color, rgba(127, 127, 127, 0.35));
  }
  .co-card .card-identity + .uo-line {
    border-top: none;
    padding-top: 0;
  }
  .co-card .uo-line .uo-text {
    flex: 1;
    text-align: right;
  }
  .co-card .uo-line .attr-list {
    list-style: none;
    padding-left: 0;
  }
  /* #329: the Appliances and Unmanaged Outlets tabs' cards below the wide tier.
     .card-header holds the Add button the table keeps in its <thead>. */
  .card-header {
    display: flex;
    justify-content: center;
    margin-bottom: 8px;
  }
  .entity-card .card-none {
    text-align: center;
  }
  /* Text docks toward its own connection button, as in the Smart Device table
     (.appl-cell is right-aligned, .uo-cell left): the Appliance card's
     button is at the right, so its text is right-aligned; the Unmanaged Outlet
     card's button is at the left, so its text is left-aligned. */
  .appliance-co-card {
    background: rgba(127, 127, 127, 0.04);
  }
  .appliance-card .card-identity,
  .appliance-card .appliance-connection {
    justify-content: flex-end;
    text-align: right;
  }
  .uo-card .card-identity .attr-list {
    list-style: none;
    padding-left: 0;
  }
  .uo-card .uo-connection .uo-occupant-list {
    display: inline-block;
    vertical-align: top;
  }
  /* #167, dev-only: :host([data-theme]) lets the theme radios above force
     light or dark regardless of the OS/browser preference -- "light"
     forces every rule below off even when prefers-color-scheme still
     says dark (:not([data-theme="light"]) guards the media-query block
     for exactly that), and "dark" duplicates the same rules outside the
     media query so they apply unconditionally. Every rule pair below
     must stay in sync by hand -- there is no CSS construct for "this
     media query OR this attribute" in one rule. */
  @media (prefers-color-scheme: dark) {
    :host(:not([data-theme="light"])) {
      background: #1c1c1c;
      --column-tint-appliance: rgba(76, 175, 80, 0.16);
      --column-tint-uo: rgba(121, 85, 72, 0.18);
    }
    :host(:not([data-theme="light"])) .header-bar,
    :host(:not([data-theme="light"])) .structured-table thead th,
    :host(:not([data-theme="light"])) .structured-table .section-spacer td {
      background: #1c1c1c;
    }
    /* Opaque, matching the frosted pane below, so rows scrolling under the
       sticky header do not show through (#480). */
    :host(:not([data-theme="light"])) .from-names-table thead th {
      background: #2e2e2e;
    }
    /* Frosted glass for the header menu (#480): the light tint is what
       separates the pane from the near-flat dark page behind it; the blur is
       only texture. The dialogs have the same look from the
       "modal-dialog-box" surface. */
    :host(:not([data-theme="light"])) .menu-list {
      background: rgba(255, 255, 255, 0.12);
      -webkit-backdrop-filter: blur(14px);
      backdrop-filter: blur(14px);
      border: 1px solid rgba(255, 255, 255, 0.18);
    }
    :host(:not([data-theme="light"])) .edit-field input,
    :host(:not([data-theme="light"])) .from-names-name:not([readonly]),
    :host(:not([data-theme="light"])) .dialog-filter-input,
    :host(:not([data-theme="light"])) .edit-field select {
      background: #1c1c1c;
    }
  }
  :host([data-theme="dark"]) {
    background: #1c1c1c;
    --column-tint-appliance: rgba(76, 175, 80, 0.16);
    --column-tint-uo: rgba(121, 85, 72, 0.18);
  }
  :host([data-theme="dark"]) .header-bar,
  :host([data-theme="dark"]) .structured-table thead th,
  :host([data-theme="dark"]) .structured-table .section-spacer td {
    background: #1c1c1c;
  }
  :host([data-theme="dark"]) .from-names-table thead th {
    background: #2e2e2e;
  }
  :host([data-theme="dark"]) .menu-list {
    background: rgba(255, 255, 255, 0.12);
    -webkit-backdrop-filter: blur(14px);
    backdrop-filter: blur(14px);
    border: 1px solid rgba(255, 255, 255, 0.18);
  }
  :host([data-theme="dark"]) .edit-field input,
  :host([data-theme="dark"]) .from-names-name:not([readonly]),
  :host([data-theme="dark"]) .dialog-filter-input,
  :host([data-theme="dark"]) .edit-field select {
    background: #1c1c1c;
  }
`, Dn = [{
	label: "Filter…",
	icon: "filter",
	action: "show_filter"
}], On = [
	{
		heading: "Add",
		icon: "add",
		entries: [
			{
				label: "Appliance…",
				icon: "appliance",
				action: "create_appliance"
			},
			{
				label: "Wall Socket…",
				icon: "uo",
				action: "create_uo"
			},
			{
				label: "Custom Appliance Type…",
				icon: "appliance_type",
				action: "create_appliance_type"
			}
		]
	},
	{
		heading: "Manage",
		icon: "manage",
		entries: [{
			label: "Custom Appliance Types…",
			icon: "appliance_type",
			action: "manage_appliance_types"
		}]
	},
	{
		heading: "Batch Tools",
		icon: "tools",
		entries: [
			{
				label: "Create Appliances from Socket names…",
				icon: "appliance",
				action: "create_appliances_from_socket_names"
			},
			{
				label: "Create Wall Sockets from Smart Devices…",
				icon: "uo",
				action: "assign_uos_to_smart_devices"
			},
			{
				label: "Export…",
				icon: "export",
				action: "export_state"
			}
		]
	}
], kn = ot, An = $e, jn = at, Mn = (e) => x`<svg class="menu-entry-icon" viewBox="0 0 24 24" aria-hidden="true">
    <path d="${e}"></path>
  </svg>`, Nn = (e, t, n, r) => x`<button
    class="menu-entry ${t ? "indented" : ""}"
    @click=${() => r.choose(e.action)}
  >
    ${Mn(n(e.icon))}${e.label}
  </button>`;
function Pn(e, t, n) {
	let { tip: r } = e;
	return x`<div class="menu-wrap">
    <button
      class="menu-btn"
      data-tip="act"
      aria-describedby=${r.id}
      aria-label="Menu"
      aria-expanded=${e.open ? "true" : "false"}
      aria-controls="header-menu"
      @click=${() => n.toggle()}
    >
      <svg class="menu-icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="${kn}"></path>
      </svg></button
    >${r.desc}
    <div class="menu-list" id="header-menu" ?hidden=${!e.open}>
      ${e.topEntries.map((e) => Nn(e, !1, t, n))}
      <hr class="menu-separator" />
      ${e.groups.map((e, r) => x`${r > 0 ? x`<hr class="menu-separator" />` : ""}<div class="menu-group">
          <p class="menu-heading ${k("heading")}">
            ${Mn(t(e.icon))}${e.heading}
          </p>
          ${e.entries.map((e) => Nn(e, !0, t, n))}
        </div>`)}
      <hr class="menu-separator" />
      <button class="menu-entry" @click=${() => n.openSettings()}>
        ${Mn(An)}Settings…
      </button>
      <button class="menu-entry" @click=${() => n.openAbout()}>
        ${Mn(jn)}About…
      </button>
    </div>
  </div>`;
}
//#endregion
//#region src/outlet-binder-panel/about-state.ts
var Fn = "outlet_binder", In = "https://github.com/apps-and-tools-gph/outlet-binder";
function Ln(e) {
	return e?.trim() || "unknown";
}
function Rn(e) {
	return e?.trim() || "unknown";
}
function zn(e) {
	return e === null ? "unknown" : String(e);
}
//#endregion
//#region src/outlet-binder-panel/about-view.ts
var Bn = lt;
function Vn(e, t, n, r) {
	return x`
    <dialog
      class="about-dialog ${M("modal-dialog-box")}"
      @close=${() => n()}
    >
      <div class="dialog-body">
        ${j("About Outlet Binder", r)}
        <dl class="about-details">
          <dt class=${k("dialog-field-prompt")}>Build</dt>
          <dd class="about-build">${Ln(e.build)}</dd>
          <dt class=${k("dialog-field-prompt")}>Home Assistant</dt>
          <dd class="about-ha-version">
            ${Rn(e.haVersion)}
          </dd>
          <dt class=${k("dialog-field-prompt")}>Database schema</dt>
          <dd class="about-schema-version">
            ${zn(e.schemaVersion)}
          </dd>
        </dl>
        <div class="about-links">
          <p class="about-links-heading ${k("dialog-field-prompt")}">
            Links
          </p>
          ${t}
          <a
            class="about-link"
            href=${In}
            target="_blank"
            rel="noopener noreferrer"
            >Outlet Binder on GitHub (README, releases, issues)<svg
              class="about-ext-icon"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="${Bn}"></path></svg
          ></a>
        </div>
      </div>
      <div class="dialog-actions">
        <button autofocus @click=${() => n()}>Close</button>
      </div>
    </dialog>
  `;
}
//#endregion
//#region src/outlet-binder-panel/appliance-types-state.ts
var Hn = () => ({
	name: "",
	has_downstream_sockets: !1,
	is_critical: !1,
	saving: !1,
	error: null
}), Un = (e) => e.name.trim() !== "", Wn = (e) => ({
	type: "outlet_binder/create_appliance_type",
	name: e.name.trim(),
	has_downstream_sockets: e.has_downstream_sockets,
	is_critical: e.is_critical
}), Gn = (e) => e.filter((e) => !e.is_system).sort((e, t) => e.name.localeCompare(t.name, void 0, { sensitivity: "base" })), Kn = (e) => {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) t.set(n.appliance_type_id, (t.get(n.appliance_type_id) ?? 0) + 1);
	return t;
};
//#endregion
//#region src/outlet-binder-panel/appliance-types-view.ts
function qn(e, t, n) {
	return x`
    <dialog
      class="create-appliance-type-dialog ${M("modal-dialog-box")}"
      @close=${() => t.close()}
      @cancel=${(e) => t.cancel(e)}
    >
      ${e ? x`
            <div class="dialog-body">
              ${j("New Custom Appliance Type", n)}
              <div class="edit-field">
                <label class=${k("dialog-field-prompt")}>name</label>
                <input
                  type="text"
                  autofocus
                  .value=${e.name}
                  ?disabled=${e.saving}
                  @input=${(e) => t.patch({ name: e.target.value })}
                />
              </div>
              <div class="create-appliance-type-traits">
                <label class="choice-row">
                  <input
                    type="checkbox"
                    .checked=${e.has_downstream_sockets}
                    ?disabled=${e.saving}
                    @change=${(e) => t.patch({ has_downstream_sockets: e.target.checked })}
                  />
                  Has downstream sockets
                </label>
                <label class="choice-row">
                  <input
                    type="checkbox"
                    .checked=${e.is_critical}
                    ?disabled=${e.saving}
                    @change=${(e) => t.patch({ is_critical: e.target.checked })}
                  />
                  Critical
                </label>
              </div>
              ${e.error === null ? "" : x`<p class="error ${A("error-text")}">
                    ${e.error}
                  </p>`}
            </div>
            <div class="dialog-actions">
              <button ?disabled=${e.saving} @click=${() => t.close()}>
                Cancel
              </button>
              <button
                ?disabled=${e.saving || !Un(e)}
                @click=${() => t.save()}
              >
                Create
              </button>
            </div>
          ` : ""}
    </dialog>
  `;
}
function Jn(e, t, n, r, i) {
	return x`
    <dialog
      class="manage-appliance-types-dialog ${M("modal-dialog-box")}"
      @close=${() => r.close()}
    >
      ${e ? x`
            <div class="dialog-body">
              ${j("Custom Appliance Types", i)}
              ${t.length === 0 ? x`<p class=${k("dialog-field-note")}>
                    No custom appliance types yet.
                  </p>` : x`<table class="manage-appliance-types-table">
                    <thead>
                      <tr>
                        <th class=${k("column-heading")}>Name</th>
                        <th class=${k("column-heading")}>
                          Downstream sockets
                        </th>
                        <th class=${k("column-heading")}>Critical</th>
                        <th class=${k("column-heading")}>In use</th>
                      </tr>
                    </thead>
                    <tbody>
                      ${t.map((e) => x`<tr>
                          <td>${e.name}</td>
                          <td>${e.has_downstream_sockets ? "Yes" : "—"}</td>
                          <td>${e.is_critical ? "Yes" : "—"}</td>
                          <td>${n.get(e.appliance_type_id) ?? 0}</td>
                        </tr>`)}
                    </tbody>
                  </table>`}
            </div>
            <div class="dialog-actions">
              <button autofocus @click=${() => r.close()}>Close</button>
              <button @click=${() => r.openCreate()}>
                Add custom type…
              </button>
            </div>
          ` : ""}
    </dialog>
  `;
}
//#endregion
//#region src/outlet-binder-panel/ha-links.ts
function Yn(e, t) {
	let n = new URLSearchParams(t.search);
	return n.set("more-info-entity-id", e), n.set("more-info-view", "settings"), `${t.pathname}?${n.toString()}`;
}
function Xn(e) {
	return `/config/integrations/integration/${encodeURIComponent(e)}`;
}
//#endregion
//#region src/outlet-binder-panel/utils.ts
var N = (e) => e ?? "—", P = (e, t) => t === null ? null : e.get(t) ?? t, F = (e, t) => e.get(t) ?? N(null), Zn = (e) => e.physical_position !== null && e.physical_position !== e.position ? e.physical_position : e.position, I = (e) => e instanceof Error || typeof e == "object" && e && "message" in e && typeof e.message == "string" ? e.message : String(e), Qn = (e, t) => `${e}: ${I(t)}`, $n = (e) => /[.!?]$/.test(e) ? e : `${e}.`, L = (e, t) => e.localeCompare(t, void 0, { numeric: !0 }), er = (e) => e.alias, tr = "No rows match the filter.", nr = "No Wall Sockets available", rr = "No Smart device sockets available", ir = (e, t) => {
	let n = e.toLowerCase().split(/\s+/).filter(Boolean);
	if (n.length === 0) return !0;
	let r = t.join("\n").toLowerCase();
	return n.every((e) => r.includes(e));
}, R = (e, t) => {
	e && (t && !e.open ? (e.showModal(), e.querySelector("[autofocus]")?.focus()) : !t && e.open && e.close());
}, ar = (e) => `${e} powered`, or = (e) => e === 1 ? "1 with an Appliance" : `${e} with Appliances`, sr = "mac", cr = {
	manufacturer: null,
	model: null,
	name: null,
	hw_version: null,
	sw_version: null,
	mac: null,
	area_id: null
};
function lr(e, t) {
	let n = e?.[t];
	if (!n) return cr;
	let r = n.connections.find(([e]) => e === sr);
	return {
		manufacturer: n.manufacturer,
		model: n.model,
		name: n.name_by_user ?? n.name,
		hw_version: n.hw_version,
		sw_version: n.sw_version,
		mac: r ? r[1].toUpperCase() : null,
		area_id: n.area_id
	};
}
var ur = "outlet_binder", dr = /* @__PURE__ */ new WeakMap(), fr = (e) => {
	let t = dr.get(e);
	if (t) return t;
	let n = /* @__PURE__ */ new Map();
	for (let { device_id: t, platform: r } of Object.values(e)) {
		if (t === null || r === ur) continue;
		let e = n.get(t) ?? /* @__PURE__ */ new Map();
		e.set(r, (e.get(r) ?? 0) + 1), n.set(t, e);
	}
	let r = /* @__PURE__ */ new Map();
	for (let [e, t] of n) {
		let [n] = [...t].sort(([e, t], [n, r]) => r - t || e.localeCompare(n));
		n && r.set(e, n[0]);
	}
	return dr.set(e, r), r;
};
function pr(e, t) {
	return e ? fr(e).get(t) ?? null : null;
}
//#endregion
//#region src/outlet-binder-panel/chain-state.ts
var mr = (e) => ({
	...e,
	gapBefore: !0
}), hr = (e) => {
	let t = new Map(e.cos.map((e) => [e.co_id, e])), n = new Map(e.appliances.map((e) => [e.appliance_id, e])), r = new Map(e.co_sockets.map((e) => [e.co_socket_id, e])), i = /* @__PURE__ */ new Map();
	for (let t of e.co_sockets) {
		let e = i.get(t.co_id) ?? [];
		e.push(t), i.set(t.co_id, e);
	}
	let a = new Map(e.appliance_sockets.map((e) => [e.appliance_socket_id, e])), o = /* @__PURE__ */ new Map();
	for (let t of e.appliance_sockets) {
		let e = o.get(t.appliance_id) ?? [];
		e.push(t), o.set(t.appliance_id, e);
	}
	return {
		cosById: t,
		appliancesById: n,
		socketsById: r,
		socketsByCo: i,
		applianceSocketsById: a,
		socketsByAppliance: o
	};
}, gr = (e, t) => {
	let { cosById: n, appliancesById: r, socketsById: i, socketsByCo: a, applianceSocketsById: o, socketsByAppliance: s } = hr(e), c = (e) => e.socket_count > 0 || (s.get(e.appliance_id)?.length ?? 0) > 0, l = (e) => e.kind === "co" ? e.co.co_id : e.appliance.appliance_id, u = (e) => e.kind === "co" ? t.co(e.co) : t.appliance(e.appliance), d = (e) => e.kind === "co" ? er(e.co) : e.appliance.name, f = (e) => {
		let t = u(e);
		switch (t.kind) {
			case "co_socket": {
				let e = i.get(t.id), r = e === void 0 ? void 0 : n.get(e.co_id);
				return r === void 0 ? void 0 : {
					kind: "co",
					co: r
				};
			}
			case "appliance_socket": {
				let e = o.get(t.id), n = e === void 0 ? void 0 : r.get(e.appliance_id);
				return n === void 0 ? void 0 : {
					kind: "appliance",
					appliance: n
				};
			}
			case "uo":
			case "nowhere": return;
		}
	}, ee = (e) => {
		let t = f({
			kind: "co",
			co: e
		});
		return t?.kind === "co" ? t.co : void 0;
	}, te = (e) => {
		let t = /* @__PURE__ */ new Set([l(e)]), n = [], r = e;
		for (let e = f(r); e !== void 0; e = f(r)) {
			let i = l(e);
			if (t.has(i)) return {
				ancestors: n,
				top: r,
				looped: !0
			};
			t.add(i), n.push(e), r = e;
		}
		return {
			ancestors: n,
			top: r,
			looped: !1
		};
	}, ne = (e) => te(e).ancestors, re = (e) => te({
		kind: "co",
		co: e
	}).ancestors.flatMap((e) => e.kind === "co" ? [e.co] : []), ie = (e) => {
		if (e.kind === "co" && !e.co.has_plug) return !0;
		let { top: t, looped: n } = te(e);
		return n ? !1 : t.kind === "co" && !t.co.has_plug || u(t).kind === "uo";
	}, ae = (e) => ie({
		kind: "co",
		co: e
	}), p = (e) => ie({
		kind: "appliance",
		appliance: e
	}), oe = (e) => {
		let t = /* @__PURE__ */ new Set(), i = (e) => {
			if (e.plugged_into_appliance_id !== null) {
				let t = r.get(e.plugged_into_appliance_id);
				return t !== void 0 && c(t) ? o({
					kind: "appliance",
					appliance: t
				}) : !0;
			}
			if (e.occupant_device_id === null) return !1;
			let t = n.get(e.occupant_device_id);
			return t !== void 0 && o({
				kind: "co",
				co: t
			});
		}, o = (e) => {
			let n = l(e);
			return !t.has(n) && (t.add(n), ((e.kind === "co" ? a.get(e.co.co_id) : s.get(e.appliance.appliance_id)) ?? []).some(i));
		};
		return o(e);
	}, se = (e) => oe({
		kind: "co",
		co: e
	}), ce = (e) => oe({
		kind: "appliance",
		appliance: e
	}), m = (e) => (e ?? []).some((e) => e.occupant_device_id !== null), h = (e) => ae(e) && se(e) ? "full" : !e.has_plug || t.co(e).kind !== "nowhere" || m(a.get(e.co_id)) ? "partial" : "orphan", g = (e) => p(e) && ce(e) ? "full" : t.appliance(e).kind !== "nowhere" || m(s.get(e.appliance_id)) ? "partial" : "orphan", le = (e, t) => {
		if (t.plugged_into_appliance_id !== null) {
			let n = r.get(t.plugged_into_appliance_id);
			return n !== void 0 && c(n) ? g(n) === "full" : e;
		}
		if (t.occupant_device_id === null) return !1;
		let i = n.get(t.occupant_device_id);
		return i !== void 0 && h(i) === "full";
	}, ue = (e, t) => le(ae(e), t), de = (e, t) => le(p(e), t), _ = (e) => {
		if (c(e)) return g(e) === "full";
		let a = t.appliance(e);
		switch (a.kind) {
			case "uo": return !0;
			case "co_socket": {
				let e = i.get(a.id), t = e === void 0 ? void 0 : n.get(e.co_id);
				return t !== void 0 && ae(t);
			}
			case "appliance_socket": {
				let e = o.get(a.id), t = e === void 0 ? void 0 : r.get(e.appliance_id);
				return t !== void 0 && p(t);
			}
			case "nowhere": return !1;
		}
	}, fe = (n) => {
		let r = (e) => e.kind === "uo" && e.id === n.uo_id;
		return e.cos.some((e) => r(t.co(e)) && h(e) === "full") || e.appliances.some((e) => r(t.appliance(e)) && (!c(e) || g(e) === "full"));
	}, pe = (e) => {
		if (e.plugged_into_appliance_id !== null) {
			let t = r.get(e.plugged_into_appliance_id);
			return t !== void 0 && c(t) ? {
				kind: "appliance",
				appliance: t
			} : void 0;
		}
		if (e.occupant_device_id === null) return;
		let t = n.get(e.occupant_device_id);
		return t === void 0 ? void 0 : {
			kind: "co",
			co: t
		};
	}, v = (e) => [...e ?? []].sort((e, t) => e.position - t.position).flatMap((e) => {
		let t = pe(e);
		return t === void 0 ? [] : [{
			child: t,
			via: e
		}];
	}), me = (e) => e.kind === "co" ? v(a.get(e.co.co_id)) : v(s.get(e.appliance.appliance_id)), y = (e, t, n) => {
		let r = l(e);
		if (n.has(r)) return [];
		let i = new Set(n).add(r), o = (e) => e.map(({ child: e, via: n }) => ({
			via: n,
			rows: y(e, t, i)
		})).filter((e) => e.rows.length > 0);
		if (e.kind === "co") {
			let n = o(v(a.get(e.co.co_id))), r = n.flatMap((e) => e.rows);
			return h(e.co) === t ? [{
				kind: "live",
				co: e.co,
				gapBefore: !1
			}, ...r] : r.length === 0 ? [] : [{
				kind: "copy",
				co: e.co,
				sockets: n.map((e) => e.via),
				gapBefore: !1
			}, ...r];
		}
		let c = o(v(s.get(e.appliance.appliance_id))), u = c.flatMap((e) => e.rows);
		return g(e.appliance) === t ? [{
			kind: "live_appliance",
			appliance: e.appliance,
			gapBefore: !1
		}, ...u] : u.length === 0 ? [] : [{
			kind: "copy_appliance",
			appliance: e.appliance,
			sockets: c.map((e) => e.via),
			gapBefore: !1
		}, ...u];
	}, he = (e) => {
		let t = e.filter((e) => f(e) === void 0), n = /* @__PURE__ */ new Set(), r = (e) => {
			let t = l(e);
			if (!n.has(t)) {
				n.add(t);
				for (let { child: t } of me(e)) r(t);
			}
		};
		t.forEach(r);
		for (let i of e) {
			if (n.has(l(i))) continue;
			let e = f(te(i).top) ?? i;
			t.push(e), r(e);
		}
		return t;
	}, ge = (e, t) => {
		let n = [], r = /* @__PURE__ */ new Map();
		for (let i of e) {
			let e = y(i, t, /* @__PURE__ */ new Set());
			if (e.length === 0) continue;
			let a = u(i), o = a.kind === "uo" ? a.id : null, s = o === null ? void 0 : r.get(o);
			if (s !== void 0) {
				s.rows.push(...e.map((e, t) => t === 0 ? mr(e) : e));
				continue;
			}
			let c = {
				uoId: o,
				sortKey: d(i),
				rows: e
			};
			n.push(c), o !== null && r.set(o, c);
		}
		return {
			drafts: n,
			byUo: r
		};
	}, _e = (n, r) => {
		let i = e.appliances.flatMap((e) => {
			if (c(e)) return [];
			let n = t.appliance(e);
			return n.kind === "uo" ? [{
				appliance: e,
				uoId: n.id
			}] : [];
		}).sort((e, t) => L(e.appliance.name, t.appliance.name));
		for (let { appliance: t, uoId: a } of i) {
			let i = r.get(a);
			if (i !== void 0) {
				i.rows.push({
					kind: "direct",
					appliance: t,
					gapBefore: !0
				});
				continue;
			}
			let o = {
				uoId: a,
				sortKey: e.uos.find((e) => e.uo_id === a)?.name ?? a,
				rows: [{
					kind: "direct",
					appliance: t,
					gapBefore: !1
				}]
			};
			n.push(o), r.set(a, o);
		}
	}, ve = (e) => e.sort((e, t) => L(e.sortKey, t.sortKey)).map(({ uoId: e, rows: t }) => ({
		uoId: e,
		rows: t
	}));
	return {
		hostOf: ee,
		ancestors: re,
		nodeAncestors: ne,
		isPowered: ae,
		applianceIsPowered: p,
		reachesAppliance: se,
		bandOf: h,
		applianceBand: g,
		socketIsComplete: ue,
		applianceSocketIsComplete: de,
		applianceIsComplete: _,
		uoIsComplete: fe,
		blocks: (t) => {
			let n = [...e.cos.map((e) => ({
				kind: "co",
				co: e
			})), ...e.appliances.filter(c).map((e) => ({
				kind: "appliance",
				appliance: e
			}))].sort((e, t) => L(d(e), d(t))), { drafts: r, byUo: i } = ge(he(n), t);
			return t === "full" && _e(r, i), ve(r);
		}
	};
}, _r = (e) => e.uo_id === null ? e.plugged_into_co_socket_id === null ? e.plugged_into_appliance_socket_id === null ? { kind: "nowhere" } : {
	kind: "appliance_socket",
	id: e.plugged_into_appliance_socket_id
} : {
	kind: "co_socket",
	id: e.plugged_into_co_socket_id
} : {
	kind: "uo",
	id: e.uo_id
}, z = (e) => _r(e), B = (e) => _r(e), vr = (e) => e.sockets_in_use > 0, yr = (e, t) => {
	if (e.occupant_device_id === null) return null;
	let n = e.plugged_into_appliance_id === null ? t.coNames : t.applianceNames;
	return {
		id: e.occupant_device_id,
		name: n.get(e.occupant_device_id) ?? null
	};
}, br = (e, t) => ({
	device: e.coNames.get(t.co_id) ?? t.co_id,
	socket: (e.socketsByCo.get(t.co_id) ?? []).length <= 1 ? null : t.alias
}), V = (e, t) => {
	let { device: n, socket: r } = br(e, t);
	return r === null ? n : `${n} > ${r}`;
}, xr = (e, t) => {
	let { device: n, socket: r } = br(e, t);
	return r === null ? n : `${r} on ${n}`;
}, Sr = (e, t) => V({
	coNames: e.applianceNames,
	socketsByCo: e.socketsByAppliance
}, {
	co_id: t.appliance_id,
	alias: String(t.position)
}), Cr = (e, t) => xr({
	coNames: e.applianceNames,
	socketsByCo: e.socketsByAppliance
}, {
	co_id: t.appliance_id,
	alias: String(t.position)
}), H = (e) => {
	let t = new Map(e.uos.map((e) => [e.uo_id, e.name])), n = new Map(e.uos.map((e) => [e.uo_id, e])), r = new Map(e.cos.map((e) => [e.co_id, e.alias])), i = new Map(e.appliances.map((e) => [e.appliance_id, e.name])), a = new Map(e.appliances.map((e) => [e.appliance_id, e])), o = /* @__PURE__ */ new Map();
	for (let t of e.co_sockets) {
		let e = o.get(t.co_id) ?? [];
		e.push(t), o.set(t.co_id, e);
	}
	let s = new Map(e.co_sockets.map((e) => [e.co_socket_id, V({
		coNames: r,
		socketsByCo: o
	}, e)])), c = /* @__PURE__ */ new Map();
	for (let t of e.appliance_sockets) {
		let e = c.get(t.appliance_id) ?? [];
		e.push(t), c.set(t.appliance_id, e);
	}
	let l = new Map(e.appliance_sockets.map((e) => [e.appliance_socket_id, Sr({
		applianceNames: i,
		socketsByAppliance: c
	}, e)])), u = /* @__PURE__ */ new Map();
	for (let t of e.cos) {
		let e = z(t);
		if (e.kind !== "uo") continue;
		let n = u.get(e.id) ?? [];
		n.push(t), u.set(e.id, n);
	}
	let d = /* @__PURE__ */ new Map();
	for (let t of e.appliances) {
		let e = B(t);
		if (e.kind !== "uo") continue;
		let n = d.get(e.id) ?? [];
		n.push(t), d.set(e.id, n);
	}
	let f = gr(e, {
		co: z,
		appliance: B
	}), ee = f.bandOf, te = (e) => ee(e) === "full", ne = f.socketIsComplete, re = f.applianceBand, ie = f.applianceSocketIsComplete, ae = f.applianceIsComplete, p = f.uoIsComplete;
	return {
		uoNames: t,
		uosById: n,
		coNames: r,
		cosById: new Map(e.cos.map((e) => [e.co_id, e])),
		coSocketLabels: s,
		socketsById: new Map(e.co_sockets.map((e) => [e.co_socket_id, e])),
		applianceNames: i,
		appliancesById: a,
		applianceSocketLabels: l,
		applianceSocketsById: new Map(e.appliance_sockets.map((e) => [e.appliance_socket_id, e])),
		socketsByCo: o,
		socketsByAppliance: c,
		cosByUo: u,
		appliancesByUo: d,
		chain: f,
		coBand: ee,
		coIsFullyChained: te,
		socketIsFullyChained: ne,
		applianceBand: re,
		applianceSocketIsFullyChained: ie,
		applianceIsFullyChained: ae,
		uoIsFullyChained: p
	};
}, U = [
	"appliances",
	"devices",
	"uos"
], wr = {
	devices: "Smart Devices",
	appliances: "Appliances",
	uos: "Wall Sockets"
}, Tr = (e) => e >= 1320 ? "wide" : e >= 780 ? "medium" : "narrow", Er = (e) => `· ${e} match`, Dr = (e, t, n = null) => n === null ? `${wr[e]} (${t})` : `${wr[e]} (${t}) ${Er(n)}`, Or = (e, t) => {
	let n = U.indexOf(e), r = U.length;
	switch (t) {
		case "ArrowRight": return U[(n + 1) % r];
		case "ArrowLeft": return U[(n - 1 + r) % r];
		case "Home": return U[0];
		case "End": return U[r - 1];
		default: return null;
	}
}, kr = (e, t, n, r = 8) => {
	let i = (e, t, n) => Math.max(r, Math.min(e, n - r - t));
	return {
		left: i(e.left, t.width, n.width),
		top: i(e.top, t.height, n.height)
	};
}, Ar = (e, t) => ({
	dx: e.x - t.left,
	dy: e.y - t.top
}), jr = (e, t) => ({
	left: e.x - t.dx,
	top: e.y - t.dy
}), Mr = (e, t, n, r) => {
	let i = kr(e, t, n);
	return {
		left: i.left - r.left,
		top: i.top - r.top
	};
}, Nr = "at_other", Pr = "Other", Fr = (e) => {
	let t = e.replace(/'+/g, "-").normalize("NFKD").replace(/⁄/g, "/").replace(/\p{M}+/gu, "").toLowerCase().replace(/'+/g, "").replace(/(?<=\d),(?=\d)/g, "").replace(/[^-a-z0-9]+/g, "-").replace(/-{2,}/g, "-").replace(/^-|-$/g, "").replace(/-/g, "_");
	return t === "" ? "unknown" : t;
}, Ir = (e, t = null) => Fr(`ob ${e}${t ? ` ${t}` : ""}`), Lr = (e) => Fr(e), Rr = (e) => e === null || e.trim() === "", zr = (e, t) => {
	let n = new Map(e.cos.map((e) => [e.co_id, e])), r = /* @__PURE__ */ new Map();
	for (let t of e.appliances) {
		let e = Ir(t.name, t.type);
		r.has(e) || r.set(e, t.name);
	}
	let i = [];
	for (let r of e.co_sockets) {
		if (r.occupant_device_id !== null) continue;
		let e = t[r.co_socket_id]?.name ?? null;
		if (e === null || Rr(e)) continue;
		let a = n.get(r.co_id);
		a && i.push({
			sortKey: er(a),
			position: r.position,
			row: {
				coSocketId: r.co_socket_id,
				coId: r.co_id,
				integrationDomain: t[r.co_socket_id]?.integration_domain ?? null,
				friendlyName: t[r.co_socket_id]?.friendly_name ?? null,
				defaultName: e
			}
		});
	}
	let a = (e) => e.integrationDomain === null ? "￿" : e.integrationDomain;
	return i.sort((e, t) => a(e.row).localeCompare(a(t.row)) || L(e.sortKey, t.sortKey) || e.row.coId.localeCompare(t.row.coId) || e.position - t.position), {
		rows: i.map((e) => e.row),
		existing: r
	};
}, Br = () => /* @__PURE__ */ new Set(), Vr = (e, t) => t[e.coSocketId] ?? e.defaultName, Hr = (e) => N(e.integrationDomain), Ur = (e) => N(e.friendlyName), Wr = (e) => e.trim() === "" ? null : `….${Lr(e)}_…`, Gr = (e, t) => {
	let n = Vr(e, t);
	return [
		Hr(e),
		n,
		Wr(n),
		Ur(e)
	];
}, Kr = (e, t, n, r) => e.filter((e) => t.has(e.coSocketId) || ir(r, Gr(e, n))), qr = (e, t, n, r) => {
	let i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map(), o = (e) => e.friendlyName ?? e.defaultName;
	for (let s of e) {
		let e = n.has(s.coSocketId), c = Vr(s, r), l = Rr(c) ? null : Ir(c, Pr), u = null, d = "duplicate";
		if (l === null) e && (u = "The Appliance needs a name.", d = "blank");
		else {
			let n = t.get(l);
			if (n !== void 0) u = `Clashes with the Appliance “${n}”. Choose a different name.`;
			else if (e) {
				let e = a.get(l);
				e ? u = `Clashes with “${Vr(e, r)}” (Socket “${o(e)}”). Choose a different name.` : a.set(l, s);
			}
		}
		u !== null && i.set(s.coSocketId, {
			text: u,
			kind: d,
			blocking: e
		});
	}
	return i;
}, Jr = (e) => Array.from(e.values()).filter((e) => e.blocking).length, Yr = (e, t) => Array.from(e.values()).filter((e) => e.blocking && e.kind === t).length, Xr = (e, t, n) => {
	let r = new Set(e.map((e) => e.coSocketId)), i = qr(e, t, r, n);
	return new Set(Array.from(r).filter((e) => !i.has(e)));
}, Zr = (e, t, n) => e.filter((e) => t.has(e.coSocketId)).map((e) => ({
	row: e,
	name: Vr(e, n).trim()
})), Qr = (e) => {
	let t = [];
	for (let n of e) {
		let e = t[t.length - 1];
		e && e.integrationDomain === n.integrationDomain ? e.rows.push(n) : t.push({
			integrationDomain: n.integrationDomain,
			rows: [n]
		});
	}
	return t;
}, $r = (e, t, n) => ({
	kind: e,
	id: t,
	...n,
	savedDraft: { ...n.draft },
	saving: !1,
	error: null,
	haItemsOpen: !1
}), ei = (e) => Object.entries(e.draft).some(([t, n]) => e.savedDraft[t] !== n), ti = (e, t) => ei(e) ? "own" : t !== null && ei(t) ? "under" : null, ni = (e, t) => e === null ? null : {
	...e,
	saving: !1,
	error: I(t)
}, ri = (e, t) => {
	let n = e.uosById.get(t);
	return n === void 0 ? null : {
		kind: "uo",
		entity: n
	};
}, ii = (e, t) => {
	let n = e.cosById.get(t);
	return n === void 0 ? null : {
		kind: "co",
		entity: n
	};
}, W = (e, t) => {
	let n = e.appliancesById.get(t);
	return n === void 0 ? null : {
		kind: "appliance",
		entity: n
	};
}, ai = (e, t) => {
	let n = e.socketsById.get(t);
	return n === void 0 ? null : ii(e, n.co_id);
}, oi = (e, t) => {
	let n = e.applianceSocketsById.get(t);
	return n === void 0 ? null : W(e, n.appliance_id);
}, si = (e, t) => e.plugged_into_appliance_id === null ? e.occupant_device_id === null ? null : ii(t, e.occupant_device_id) : W(t, e.plugged_into_appliance_id), ci = {
	name: "name",
	alias: "alias",
	location_note: "location note",
	appliance_type_id: "type",
	description: "description",
	location_override_ha_area_id: "HA area",
	location_override_location_note: "override note",
	socket_type: "type",
	ha_area_id: "HA area",
	socket_count: "sockets"
}, li = /* @__PURE__ */ new Map([["ha_area_id", "— none —"], ["location_override_ha_area_id", "— inherit —"]]), ui = "Areas are defined in Home Assistant, not in Outlet Binder.", G = /* @__PURE__ */ new Set(["socket_count"]), di = /^\s*-?\d+\s*$/, fi = (e, t) => !t.some((t) => (e[t] ?? "").trim() === "") && Object.entries(e).every(([e, t]) => !G.has(e) || di.test(t)), pi = (e) => fi(e.draft, hi[e.kind].requiredFields), mi = (e) => {
	let t = hi[e.kind], n = new Set(t.requiredFields), r = {
		type: t.wsType,
		[t.idField]: e.id
	};
	for (let [t, i] of Object.entries(e.draft)) r[t] = G.has(t) ? Number(i) : n.has(t) ? i : i.trim() === "" ? null : i;
	for (let [t, n] of Object.entries(e.passthrough)) r[t] = n;
	return r;
}, K = {
	uo: "Wall Socket",
	appliance: "Appliance",
	co: "Smart Device",
	co_socket: "Smart Socket"
}, hi = {
	uo: {
		wsType: "outlet_binder/update_uo",
		idField: "uo_id",
		requiredFields: ["name"]
	},
	appliance: {
		wsType: "outlet_binder/update_appliance",
		idField: "appliance_id",
		requiredFields: ["name", "appliance_type_id"]
	},
	co: {
		wsType: "outlet_binder/update_co",
		idField: "co_id",
		requiredFields: ["alias"]
	},
	co_socket: {
		wsType: "outlet_binder/update_co_socket",
		idField: "co_socket_id",
		requiredFields: ["alias"]
	}
}, gi = (e, t) => {
	switch (e.kind) {
		case "uo": return t?.uoNames.get(e.id) ?? e.savedDraft.name;
		case "appliance": return t?.applianceNames.get(e.id) ?? e.savedDraft.name;
		case "co": return t?.coNames.get(e.id) ?? e.savedDraft.alias;
		case "co_socket": {
			let n = t === null ? void 0 : t.socketsById.get(e.id);
			return t === null || n === void 0 ? e.savedDraft.alias : V(t, n);
		}
	}
}, _i = {
	uo: {
		wsType: "outlet_binder/delete_uo",
		idField: "uo_id"
	},
	appliance: {
		wsType: "outlet_binder/delete_appliance",
		idField: "appliance_id"
	},
	co: {
		wsType: "outlet_binder/delete_co",
		idField: "co_id"
	}
}, vi = {
	uo: {
		wsType: "outlet_binder/create_uo",
		requiredFields: ["name"]
	},
	appliance: {
		wsType: "outlet_binder/create_appliance",
		requiredFields: ["name", "appliance_type_id"]
	}
}, yi = (e) => fi(e.draft, vi[e.kind].requiredFields), bi = {
	uo: {
		name: "",
		location_note: "",
		ha_area_id: ""
	},
	appliance: {
		name: "",
		appliance_type_id: "",
		socket_count: "0",
		description: ""
	}
}, xi = (e) => [...e].sort((e, t) => {
	let n = e.appliance_type_id === Nr;
	return n === (t.appliance_type_id === "at_other") ? e.name.localeCompare(t.name, void 0, { sensitivity: "base" }) || Number(t.is_system) - Number(e.is_system) : n ? -1 : 1;
}), Si = (e) => e.appliance_type_id === "at_other" ? `* ${e.name} *` : e.is_system ? e.name : `${e.name} (custom)`, Ci = (e, t) => e.find((e) => e.appliance_type_id === t)?.has_downstream_sockets ?? !1, wi = (e, t) => e === "appliance" && t === "socket_count", Ti = (e, t, n) => {
	let r = Object.keys(t);
	return e !== "appliance" || Ci(n, t.appliance_type_id ?? "") ? r : r.filter((e) => e !== "socket_count");
}, Ei = (e, t, n, r, i) => {
	let a = {
		...t,
		[n]: r
	};
	if (e === "appliance" && n === "appliance_type_id") {
		if (Ci(i, r)) {
			let e = Number(t.socket_count ?? "0");
			a.socket_count = Number.isInteger(e) && e >= 1 ? t.socket_count : "1";
		} else a.socket_count = "0";
	}
	return a;
}, Di = (e) => ({
	draft: {
		name: e.name,
		ha_area_id: e.ha_area_id ?? "",
		location_note: e.location_note ?? "",
		socket_count: String(e.socket_count)
	},
	passthrough: {},
	pluggedIntoHaDevice: null,
	titleHaDevice: null,
	readonlyFields: [["sockets in use", String(e.sockets_in_use)]]
}), Oi = "Socket's HA name", ki = (e) => [Oi, e === void 0 ? "…" : N(e)], Ai = (e, t) => {
	let n = B(e);
	switch (n.kind) {
		case "co_socket": return {
			text: F(t.coSocketLabels, n.id),
			target: ai(t, n.id)
		};
		case "appliance_socket": return {
			text: F(t.applianceSocketLabels, n.id),
			target: oi(t, n.id)
		};
		case "uo": return {
			text: F(t.uoNames, n.id),
			target: ri(t, n.id)
		};
		case "nowhere": return null;
	}
}, ji = (e, t, n) => {
	let r = B(e);
	return {
		draft: {
			name: e.name,
			appliance_type_id: e.appliance_type_id,
			socket_count: String(e.socket_count),
			description: e.description ?? ""
		},
		passthrough: {},
		pluggedInto: Ai(e, t),
		pluggedIntoHaDevice: r.kind === "co_socket" ? t.socketsById.get(r.id)?.co_id ?? null : null,
		titleHaDevice: null,
		readonlyFields: [ki(n)]
	};
}, Mi = (e, t, n) => {
	if (!e.has_plug) return "---> —";
	if (z(e).kind === "nowhere") return "---> unplugged";
	let r = e.inherited_ha_area_source_id;
	if (r === null) return "---> —";
	let i = (e) => N(P(n, e)), a = t.uosById.get(r);
	if (a) return `---> ${a.name} : ${i(a.ha_area_id)}`;
	let o = t.cosById.get(r);
	return o ? `---> ${o.alias} : ${i(o.location_override?.ha_area_id ?? null)}` : "---> —";
}, Ni = (e, t) => {
	switch (e.kind) {
		case "uo": return {
			text: P(t.uoNames, e.id) ?? e.id,
			target: ri(t, e.id)
		};
		case "co_socket": {
			let n = t.socketsById.get(e.id);
			return n ? {
				text: V(t, n),
				target: ii(t, n.co_id)
			} : {
				text: N(null),
				target: null
			};
		}
		case "appliance_socket": {
			let n = t.applianceSocketsById.get(e.id);
			return n ? {
				text: Sr(t, n),
				target: W(t, n.appliance_id)
			} : {
				text: N(null),
				target: null
			};
		}
		case "nowhere": return null;
	}
}, Pi = (e, t, n) => {
	let r = z(e), i = r.kind === "co_socket" ? t.socketsById.get(r.id) : void 0;
	return {
		draft: {
			alias: e.alias,
			location_override_ha_area_id: e.location_override?.ha_area_id ?? "",
			location_override_location_note: e.location_override?.location_note ?? ""
		},
		passthrough: {},
		inheritLabel: Mi(e, t, n),
		pluggedInto: Ni(r, t),
		pluggedIntoHaDevice: i?.co_id ?? null,
		titleHaDevice: e.co_id,
		readonlyFields: [["all on/off entity", N(e.all_on_off_entity_registry_id)], ["created at", e.created_at]]
	};
}, Fi = (e, t) => {
	let n = yr(e, t);
	return {
		draft: {
			alias: e.alias,
			socket_type: e.socket_type ?? ""
		},
		passthrough: { physical_position: e.physical_position },
		pluggedInto: n === null ? null : {
			text: N(n.name),
			target: si(e, t)
		},
		pluggedIntoHaDevice: n !== null && e.plugged_into_appliance_id === null ? n.id : null,
		titleHaDevice: e.co_id,
		readonlyFields: [["position", String(e.position)], ["monitoring entity", N(e.monitoring_entity_registry_id)]]
	};
}, Ii = 4, q = 8;
function Li(e, t, n) {
	return n < t ? t : Math.min(Math.max(e, t), n);
}
function Ri(e, t, n, r = null) {
	let i = n.height - (e.top + e.height) - Ii, a = e.top - Ii, o = t.height + q <= i, s = t.height + q <= a, c = o || !s && i >= a ? e.top + e.height + Ii : e.top - Ii - t.height, l = r === null ? null : r.left - Ii - t.width;
	return {
		left: Li(l !== null && l >= q ? l : e.left, q, n.width - t.width - q),
		top: Li(c, q, n.height - t.height - q)
	};
}
function zi(e) {
	let { event: t, pointerType: n, lastInput: r, host: i } = e;
	if (t === "escape") return "hide";
	if (t === "click") return i === "info" && n === "touch" ? "toggle" : "hide";
	if (i === null) return "ignore";
	switch (t) {
		case "pointerover": return n === "touch" ? "ignore" : "showDelayed";
		case "pointerout":
		case "focusout": return "hide";
		case "focusin": return r === "keyboard" ? "show" : "ignore";
	}
}
var Bi = /^(- |\d+\. )/;
function Vi(e) {
	let t = e.indexOf("\n\n");
	return t >= 0 ? {
		title: e.slice(0, t),
		body: e.slice(t + 2)
	} : Bi.test(e) ? {
		title: "",
		body: e
	} : {
		title: e,
		body: ""
	};
}
function Hi(e) {
	return e.split("\n").map((e) => {
		let t = Bi.exec(e);
		return t ? {
			kind: "item",
			marker: t[1].trim(),
			text: e.slice(t[1].length)
		} : e.startsWith("    ") ? {
			kind: "cont",
			marker: "",
			text: e.trimStart()
		} : {
			kind: "plain",
			marker: "",
			text: e
		};
	});
}
var Ui = [
	"appliance",
	"co",
	"uo"
], Wi = (e) => Ui.includes(e), Gi = {
	appliance: "appliance",
	appliance_socket: "appliance",
	co: "co",
	co_socket: "co",
	uo: "uo"
}, Ki = {
	...K,
	appliance_socket: "Socket"
}, qi = (e, t, n) => ({
	icon: e,
	title: t,
	action: n.action ?? "",
	blocked: n.blocked ?? !1,
	attrs: n.attrs ?? []
}), J = (e, t, n = {}) => qi(Gi[e], `${Ki[e]}: ${t}`, n), Ji = (e, t = {}) => qi(null, e, t), Yi = (e) => e.blocked ? e : {
	...e,
	action: ""
}, Xi = "- ", Zi = (e) => e.replace(/[\t\r\n]+/g, " "), Qi = (e) => {
	let t = (e.action === "" ? [e.title] : [e.title, e.action]).map(Zi), n = e.attrs.flatMap((e) => [`${Zi(e.label)}:\t${Zi(e.value)}`, ...(e.items ?? []).map((e) => `${Xi}${Zi(e)}`)]);
	return [t.join("\n"), ...n.length > 0 ? [n.join("\n")] : []].join("\n\n");
}, $i = (e, t, n) => {
	let r = e.indexOf("\n\n"), i = (r >= 0 ? e.slice(0, r) : e).split("\n"), a = [];
	if (r >= 0) for (let t of e.slice(r + 2).split("\n")) {
		let e = a.at(-1);
		if (t.startsWith(Xi) && e !== void 0) {
			e.items.push(t.slice(2));
			continue;
		}
		let n = t.indexOf(":	");
		a.push(n >= 0 ? {
			label: t.slice(0, n),
			value: t.slice(n + 2),
			items: []
		} : {
			label: "",
			value: t,
			items: []
		});
	}
	return {
		icon: t,
		title: i[0] ?? "",
		action: i[1] ?? "",
		blocked: n,
		attrs: a.map(({ items: e, ...t }) => e.length > 0 ? {
			...t,
			items: e
		} : t)
	};
}, ea = {
	system: "Auto",
	light: "Light",
	dark: "Dark"
}, ta = "system", na = "outlet-binder-panel:theme-override", ra = () => {
	try {
		let e = localStorage.getItem(na);
		return e !== null && Object.hasOwn(ea, e) ? e : ta;
	} catch {
		return ta;
	}
}, ia = "outlet-binder-panel:seen-cos", aa = () => {
	let e;
	try {
		e = localStorage.getItem(ia);
	} catch {
		return null;
	}
	if (e === null) return null;
	try {
		return JSON.parse(e);
	} catch {
		return {};
	}
}, oa = (e) => {
	try {
		localStorage.setItem(ia, JSON.stringify(e));
	} catch {}
}, sa = (e, t, n) => {
	let r = t === null, i = t ?? {}, a = /* @__PURE__ */ new Set(), o = {};
	for (let t of e) {
		let e = i[t.co_id], s = e && e.createdAt === t.created_at ? e : {
			createdAt: t.created_at,
			firstSeenAt: r ? 0 : n
		};
		o[t.co_id] = s, n - s.firstSeenAt < 6e5 && a.add(t.co_id);
	}
	return {
		newIds: a,
		nextSeen: o
	};
}, ca = (e) => B(e).kind === "nowhere", la = (e) => !vr(e), ua = (e, t) => e.name.localeCompare(t.name), da = (e) => {
	let t = [], n = [];
	for (let r of e.appliances) (ca(r) ? t : n).push(r);
	return {
		isolated: t.sort(ua),
		inUse: n.sort(ua)
	};
}, fa = (e) => {
	let t = [], n = [];
	for (let r of e.uos) (la(r) ? t : n).push(r);
	return {
		isolated: t.sort(ua),
		inUse: n.sort(ua)
	};
}, pa = {
	full: "Appliance → Smart Socket → Wall Socket",
	partial: "Appliance → Smart Socket OR Smart Socket → Wall Socket",
	orphan: "Unconnected Smart Socket"
}, ma = [
	"full",
	"partial",
	"orphan"
], ha = "outlet-binder-panel:collapsed-sections", ga = () => {
	try {
		let e = localStorage.getItem(ha);
		if (e === null) return /* @__PURE__ */ new Set();
		let t = JSON.parse(e);
		return Array.isArray(t) ? new Set(t.filter((e) => ma.includes(e))) : /* @__PURE__ */ new Set();
	} catch {
		return /* @__PURE__ */ new Set();
	}
}, _a = (e) => {
	try {
		localStorage.setItem(ha, JSON.stringify([...e]));
	} catch {}
}, va = {
	isolated: "Isolated",
	in_use: "In use"
}, ya = ["isolated", "in_use"], ba = "outlet-binder-panel:collapsed-side-sections", xa = () => ({
	appliance: /* @__PURE__ */ new Set(["in_use"]),
	uo: /* @__PURE__ */ new Set(["in_use"])
}), Sa = () => {
	try {
		let e = localStorage.getItem(ba);
		if (e === null) return xa();
		let t = JSON.parse(e);
		if (typeof t != "object" || !t) return xa();
		let n = t, r = xa(), i = (e) => {
			let t = n[e];
			return Array.isArray(t) ? new Set(t.filter((e) => ya.includes(e))) : r[e];
		};
		return {
			appliance: i("appliance"),
			uo: i("uo")
		};
	} catch {
		return xa();
	}
}, Ca = (e) => {
	try {
		localStorage.setItem(ba, JSON.stringify({
			appliance: [...e.appliance],
			uo: [...e.uo]
		}));
	} catch {}
}, wa = "outlet-binder-panel:active-tab", Ta = () => {
	try {
		let e = localStorage.getItem(wa);
		return U.includes(e) ? e : "devices";
	} catch {
		return "devices";
	}
}, Ea = (e) => {
	try {
		localStorage.setItem(wa, e);
	} catch {}
}, Da = (e, t) => {
	let n = e.plugged_into_appliance_id;
	return n === null ? e.occupant_device_id === null ? {
		appliance: void 0,
		co: void 0,
		name: ""
	} : {
		appliance: void 0,
		co: t.cosById.get(e.occupant_device_id),
		name: N(t.coNames.get(e.occupant_device_id))
	} : {
		appliance: t.appliancesById.get(n),
		co: void 0,
		name: N(P(t.applianceNames, n))
	};
}, Oa = (e, t) => {
	let n = "co_id" in e ? z(e) : B(e);
	switch (n.kind) {
		case "co_socket": {
			let e = t.socketsById.get(n.id), r = e === void 0 ? void 0 : t.cosById.get(e.co_id);
			return e === void 0 || r === void 0 ? null : (t.socketsByCo.get(r.co_id) ?? []).length > 1 ? `${r.alias} Socket ${Zn(e)}` : r.alias;
		}
		case "appliance_socket": {
			let e = t.applianceSocketsById.get(n.id), r = e === void 0 ? void 0 : t.appliancesById.get(e.appliance_id);
			return e === void 0 || r === void 0 ? null : (t.socketsByAppliance.get(r.appliance_id) ?? []).length > 1 ? `${r.name} Socket ${e.position}` : r.name;
		}
		case "uo":
		case "nowhere": return null;
	}
}, ka = (e, t) => {
	let n = Oa(e, t);
	return n === null ? null : `In: ${n}`;
}, Aa = (e, t) => {
	let n = "co_id" in e ? {
		kind: "co",
		co: e
	} : {
		kind: "appliance",
		appliance: e
	}, r = t.chain.nodeAncestors(n).at(-1) ?? n;
	if (r.kind === "co" && !r.co.has_plug) return r.co.alias;
	let i = r.kind === "co" ? z(r.co) : B(r.appliance);
	return i.kind === "uo" ? t.uoNames.get(i.id) ?? null : null;
}, ja = (e, t) => e.has_plug ? Aa(e, t) : null, Ma = (e, t) => `${N(e)}: ${N(t)}`, Na = "View/Edit", Pa = (e) => J("co", e.name, {
	action: Na,
	attrs: [
		{
			label: "Model",
			value: `${N(e.integration)} : ${N(e.model)}`
		},
		...e.uoName === null ? [] : [{
			label: "In",
			value: Ma(e.uoName, e.effectiveArea)
		}],
		{
			label: "Area",
			value: N(e.deviceArea)
		}
	]
}), Fa = (e) => J("appliance", e.name, {
	action: Na,
	attrs: [
		{
			label: "Type",
			value: N(e.type)
		},
		{
			label: "Plugged into",
			value: e.pluggedInto ?? "Not plugged in"
		},
		...e.uoName === null ? [] : [{
			label: "In",
			value: Ma(e.uoName, e.effectiveArea)
		}],
		...e.description ? [{
			label: "Description",
			value: e.description
		}] : []
	]
}), Ia = (e) => J("uo", e.name, {
	action: Na,
	attrs: [
		{
			label: "Area",
			value: N(e.area)
		},
		...e.note ? [{
			label: "Note",
			value: e.note
		}] : [],
		{
			label: "Sockets",
			value: `${e.socketsInUse} of ${e.socketCount} in use`
		}
	]
}), La = (e, t, n) => {
	if ((n.socketsByCo.get(e.co_id) ?? []).length < 2) return e.alias;
	let r = t.map(Zn).sort((e, t) => e - t);
	return `${e.alias} ${r.length === 1 ? "Socket" : "Sockets"} ${r.join(", ")}`;
}, Ra = (e, t, n) => {
	if ((n.socketsByAppliance.get(e.appliance_id) ?? []).length < 2) return e.name;
	let r = t.map((e) => e.position).sort((e, t) => e - t);
	return `${e.name} ${r.length === 1 ? "Socket" : "Sockets"} ${r.join(", ")}`;
}, za = (e, t) => t.coBand(e), Ba = (e, t) => {
	let n = B(e);
	switch (n.kind) {
		case "co_socket": {
			let e = t.socketsById.get(n.id), r = e ? t.cosById.get(e.co_id) : void 0;
			return e && r ? {
				kind: "co_socket",
				co: r,
				socket: e
			} : null;
		}
		case "appliance_socket": {
			let e = t.applianceSocketsById.get(n.id), r = e ? t.appliancesById.get(e.appliance_id) : void 0;
			return e && r ? {
				kind: "appliance_socket",
				appliance: r,
				socket: e
			} : null;
		}
		case "uo": {
			let e = t.uosById.get(n.id);
			return e ? {
				kind: "uo",
				uo: e
			} : null;
		}
		case "nowhere": return null;
	}
}, Va = (e, t) => [...t.cosByUo.get(e.uo_id) ?? []].sort((e, t) => L(er(e), er(t))), Ha = (e, t) => [...t.appliancesByUo.get(e.uo_id) ?? []].sort(ua), Ua = (e) => ({
	full: e.chain.blocks("full"),
	partial: e.chain.blocks("partial"),
	orphan: e.chain.blocks("orphan")
}), Wa = () => ({
	appliance: 0,
	co: 0,
	coReadyNotPowered: 0,
	coNoConsumersButPowered: 0,
	uo: 0,
	socketTotal: 0,
	socketInUse: 0
}), Ga = (e, t) => {
	let n = {
		full: Wa(),
		partial: Wa(),
		orphan: Wa()
	};
	for (let r of e.appliances) {
		let e = t.socketsByAppliance.get(r.appliance_id) ?? [];
		if (e.length > 0 || r.socket_count > 0) {
			let i = t.applianceBand(r);
			n[i].appliance += 1, n[i].socketTotal += e.length, n[i].socketInUse += e.filter((e) => e.occupant_device_id !== null).length;
			continue;
		}
		ca(r) ? n.orphan.appliance += 1 : t.applianceIsFullyChained(r) ? n.full.appliance += 1 : n.partial.appliance += 1;
	}
	for (let r of e.cos) {
		let e = t.socketsByCo.get(r.co_id) ?? [], i = za(r, t);
		if (n[i].socketTotal += e.length, n[i].socketInUse += e.filter((e) => e.occupant_device_id !== null).length, i === "full") {
			n.full.co += 1;
			continue;
		}
		if (i === "orphan") {
			n.orphan.co += 1;
			continue;
		}
		n.partial.co += 1, t.chain.isPowered(r) ? n.partial.coNoConsumersButPowered += 1 : n.partial.coReadyNotPowered += 1;
	}
	for (let r of e.uos) la(r) ? n.orphan.uo += 1 : t.uoIsFullyChained(r) ? n.full.uo += 1 : n.partial.uo += 1;
	return n;
}, Ka = (e, t) => {
	let n = `${t.socketTotal}, ${or(t.socketInUse)}`;
	switch (e) {
		case "orphan": return [{
			label: "Devices",
			value: String(t.co)
		}, {
			label: "Sockets",
			value: String(t.socketTotal)
		}];
		case "partial": return [
			{
				label: "Devices",
				value: `${t.co}, ${ar(t.coNoConsumersButPowered)}`
			},
			{
				label: "Sockets",
				value: n
			},
			{
				label: "Wall Sockets",
				value: String(t.uo)
			}
		];
		case "full": return [
			{
				label: "Devices",
				value: String(t.co)
			},
			{
				label: "Sockets",
				value: n
			},
			{
				label: "Wall Sockets",
				value: String(t.uo)
			}
		];
	}
}, qa = "Clear the filter to collapse sections", Ja = (e, t) => e ? "filtering" : t ? "expand" : "collapse", Ya = {
	collapse: "Collapse",
	expand: "Expand"
}, Xa = (e, t, n) => n === "filtering" ? Ji(qa, { attrs: t }) : Ji(e, {
	action: Ya[n],
	attrs: t
}), Za = (e, t, n) => Xa(pa[e], Ka(e, t), n), Qa = {
	appliance: "Appliances",
	uo: "Wall Sockets"
}, $a = (e, t, n, r) => Xa(`${va[t]} ${Qa[e]}`, [{
	label: "Count",
	value: String(n)
}], r), eo = (e, t) => {
	switch (e) {
		case "appliance": return Ji("Appliances", {
			action: "Plugged in to a Smart Socket",
			attrs: [{
				label: "All Appliances",
				value: String(t.appliances)
			}]
		});
		case "co": return Ji("Smart devices & Sockets", {
			action: "Smart plugs and power strips, and the switchable Sockets on each",
			attrs: [{
				label: "Devices",
				value: String(t.cos)
			}, {
				label: "Sockets",
				value: `${t.socketTotal}, ${or(t.socketInUse)}`
			}]
		});
		case "uo": return Ji("Wall Sockets", {
			action: "Where your Smart devices are plugged in",
			attrs: [{
				label: "All Wall Sockets",
				value: String(t.uos)
			}]
		});
	}
}, to = (e, t, n) => `${e} ${e === 1 ? t : n}`, no = (e, t) => {
	let n = e.area_id ? t.areas?.[e.area_id] : void 0;
	return {
		area: n,
		floor: n?.floor_id ? t.floors?.[n.floor_id] : void 0
	};
}, ro = (e, t, n, r) => {
	let i = lr(r.devices, e.co_id), { area: a, floor: o } = no(i, r), s = n.filter((e) => e.monitoring_entity_registry_id !== null).map((e) => String(Zn(e)));
	return {
		coId: e.co_id,
		title: {
			text: e.alias,
			target: {
				kind: "co",
				entity: e
			}
		},
		fields: [
			["device name", i.name],
			["make and model", i.manufacturer === null && i.model === null ? null : `${N(i.manufacturer)}:${N(i.model)}`],
			["MAC address", i.mac],
			["hardware version", i.hw_version],
			["software version", i.sw_version],
			["area", a?.name ?? null],
			["floor", o?.name ?? null],
			["Wall Socket", z(e).kind === "nowhere" ? "Not linked yet" : "Linked"],
			["Sockets", String(n.length)],
			["reporting power", s.length > 0 ? s.join(", ") : "None"],
			["all on/off", e.all_on_off_entity_registry_id === null ? "No" : "Yes"],
			["integration", t.integration_domain],
			["pattern", t.pattern_id]
		]
	};
}, io = (e, t, n) => {
	let r = new Map(t.cos.map((e) => [e.co_id, e])), i = [], a = 0;
	for (let o of e) {
		let e = r.get(o.co_id);
		if (!e) continue;
		let s = t.co_sockets.filter((t) => t.co_id === e.co_id).sort((e, t) => e.position - t.position);
		a += s.length, i.push(ro(e, o, s, n));
	}
	return i.length === 0 ? null : (i.sort((e, t) => L(e.title.text, t.title.text)), {
		heading: `Found ${to(i.length, "new Smart Device", "new Smart Devices")} with ${to(a, "Socket", "Sockets")}`,
		entries: i
	});
}, ao = (e) => e.trim() !== "", oo = "powering", so = "holding", co = (e, t) => `${e}: ${N(t)}`, lo = (e, t) => [["HA area", t], ["location note", e.location_note]], uo = (e, t) => [e.name, ...lo(e, t.uoArea(e)).map(([e, t]) => co(e, t))], fo = (e, t) => t === "table" ? `(${N(e.manufacturer)}:${N(e.model)})` : `(${N(e.manufacturer)} : ${N(e.model)})`, po = (e, t) => (t.socketsByCo.get(e.co_id) ?? []).map((e) => Da(e, t).name), mo = (e, t) => (t.socketsByAppliance.get(e.appliance_id) ?? []).map((e) => Da(e, t).name), ho = (e, t) => [
	e.alias,
	fo(t.coModel(e), "table"),
	Oa(e, t.h) ?? "",
	...po(e, t.h)
], go = (e, t) => [
	e.name,
	e.type ? `(${e.type})` : "",
	ka(e, t) ?? "",
	...mo(e, t)
], _o = (e, t, n) => {
	let r = e === null ? null : ka(e, n.h);
	return e !== null && r !== null ? [r, Aa(e, n.h) ?? ""] : t === null ? [] : uo(t, n);
}, vo = (e, t, n) => [
	e.alias,
	fo(n.coModel(e), "cards"),
	...po(e, n.h),
	..._o(e, t, n)
], yo = (e, t, n) => [
	e.name,
	e.type ? `(${e.type})` : "",
	...mo(e, n.h),
	..._o(e, t, n)
], bo = (e, t, n, r) => {
	switch (e.kind) {
		case "live": return n === "table" ? ho(e.co, r) : vo(e.co, t, r);
		case "live_appliance": return n === "table" ? go(e.appliance, r.h) : yo(e.appliance, t, r);
		case "copy": return n === "table" ? [La(e.co, e.sockets, r.h)] : [];
		case "copy_appliance": return n === "table" ? [Ra(e.appliance, e.sockets, r.h)] : [];
		case "direct": return n === "table" ? [e.appliance.name] : [e.appliance.name, ..._o(null, t, r)];
	}
}, xo = (e, t, n) => {
	let r = e.uoId === null ? null : n.h.uosById.get(e.uoId) ?? null;
	return [...t === "table" && r !== null ? uo(r, n) : [], ...e.rows.flatMap((e) => bo(e, r, t, n))];
}, So = (e, t) => `${e}:${t}`, Co = (e, t) => {
	let n = Ba(e, t);
	if (n === null) return null;
	switch (n.kind) {
		case "co_socket": return {
			name: n.co.alias,
			suffix: `: ${Zn(n.socket)}`
		};
		case "appliance_socket": return {
			name: n.appliance.name,
			suffix: `: ${n.socket.position}`
		};
		case "uo": return {
			name: n.uo.name,
			suffix: null
		};
	}
}, wo = (e, t) => {
	let n = Co(e, t);
	return [e.name, ...n === null ? [] : [
		"in",
		n.name,
		n.suffix ?? ""
	]];
}, To = (e, t) => {
	let n = Va(e, t.h), r = Ha(e, t.h);
	return [
		...uo(e, t),
		...n.length === 0 ? [] : [oo, ...n.map((e) => e.alias)],
		...r.length === 0 ? [] : [so, ...r.map((e) => e.name)]
	];
}, Eo = (e, t, n, r, i, a) => {
	let o = (t) => !ao(e) || ir(e, t()), s = /* @__PURE__ */ new Set(), c = 0;
	for (let [e, n] of Object.entries(t)) n.forEach((t, n) => {
		o(() => xo(t, i, a)) && (s.add(So(e, n)), c += t.rows.filter((e) => e.kind !== "copy" && e.kind !== "copy_appliance").length);
	});
	let l = new Set(n.filter((e) => o(() => wo(e, a.h))).map((e) => e.appliance_id)), u = new Set(r.filter((e) => o(() => To(e, a))).map((e) => e.uo_id));
	return {
		filtering: ao(e),
		blocks: s,
		appliances: l,
		uos: u,
		counts: {
			devices: c,
			appliances: l.size,
			uos: u.size
		}
	};
}, Do = {
	uk: xt,
	eu: _t,
	us: St,
	de: gt,
	fr: vt,
	it: yt,
	jp: bt,
	au: mt,
	ch: ht
};
//#endregion
//#region src/outlet-binder-panel/area-picker.ts
function Oo(e, t) {
	let n = new Map(t.map((e) => [e.floor_id, e])), r = /* @__PURE__ */ new Map(), i = [];
	for (let t of e) {
		let e = {
			area_id: t.area_id,
			name: t.name
		};
		if (t.floor_id !== null && n.has(t.floor_id)) {
			let n = r.get(t.floor_id) ?? [];
			n.push(e), r.set(t.floor_id, n);
		} else i.push(e);
	}
	let a = [...r.entries()].map(([e, t]) => ({
		floor: n.get(e),
		options: [...t].sort((e, t) => e.name.localeCompare(t.name))
	})).sort((e, t) => e.floor.level === null && t.floor.level === null ? e.floor.name.localeCompare(t.floor.name) : e.floor.level === null ? 1 : t.floor.level === null ? -1 : e.floor.level === t.floor.level ? e.floor.name.localeCompare(t.floor.name) : e.floor.level - t.floor.level).map(({ floor: e, options: t }) => ({
		label: e.name,
		options: t
	}));
	return i.length === 0 ? a : (i.sort((e, t) => e.name.localeCompare(t.name)), [...a, {
		label: null,
		options: i
	}]);
}
function ko(e) {
	return new Map(e.map((e) => [e.area_id, e.name]));
}
function Ao(e, t) {
	let n = Object.values(e ?? {});
	return {
		groups: Oo(n, Object.values(t ?? {})),
		names: ko(n)
	};
}
var jo = { kind: "none" }, Mo = (e, t) => e === null || e === t, No = (e, t, n) => {
	let r = e.cos.filter((e) => e.has_plug && z(e).kind === "nowhere").map((e) => {
		let r = t(e.co_id), i = r === null ? null : n.get(r) ?? null;
		return {
			coId: e.co_id,
			label: e.alias,
			areaId: i === null ? null : r,
			areaName: i
		};
	}), i = (e) => e.areaName ?? "￿";
	return r.sort((e, t) => L(i(e), i(t)) || L(e.label, t.label) || e.coId.localeCompare(t.coId));
}, Po = (e) => e ?? "No room in HA", Fo = (e) => e.label, Io = (e) => [Po(e.areaName), Fo(e)], Lo = (e, t, n) => e.filter((e) => Y(t, e).kind !== "none" || ir(n, Io(e))), Ro = (e) => {
	let t = [];
	for (let n of e) {
		let e = t[t.length - 1];
		e && e.areaId === n.areaId ? e.rows.push(n) : t.push({
			areaId: n.areaId,
			areaName: n.areaName,
			rows: [n]
		});
	}
	return t;
}, zo = (e, t) => t[e.coId] ?? e.areaName ?? e.label, Bo = "\0", Vo = (e) => {
	switch (e.kind) {
		case "none": return "none";
		case "new": return "new";
		case "existing": return `existing${Bo}${e.uoId}`;
	}
}, Ho = (e) => {
	let [t, n] = e.split(Bo);
	return t === "new" ? { kind: "new" } : t === "existing" && n ? {
		kind: "existing",
		uoId: n
	} : jo;
}, Y = (e, t) => e[t.coId] ?? jo, Uo = (e, t, n) => {
	let r = [], i = t.uos.filter((t) => Mo(e.areaId, t.ha_area_id)).sort((e, t) => L(e.name, t.name) || e.uo_id.localeCompare(t.uo_id));
	for (let t of i) {
		let i = e.areaId === null && t.ha_area_id !== null ? n.get(t.ha_area_id) : void 0;
		r.push({
			value: Vo({
				kind: "existing",
				uoId: t.uo_id
			}),
			label: i === void 0 ? t.name : `${t.name} (${i})`
		});
	}
	return r;
}, Wo = (e) => e.trim() === "", Go = (e, t, n) => new Set(e.filter((e) => Y(t, e).kind === "new" && Wo(zo(e, n))).map((e) => e.coId)), Ko = (e) => e.trim().replace(/ /g, "_").replace(/[A-Z]/g, (e) => e.toLowerCase()), qo = (e, t, n, r) => {
	let i = new Set(r.map((e) => Ko(e.name))), a = e.filter((e) => Y(t, e).kind === "new" && !Wo(zo(e, n))).map((e) => ({
		coId: e.coId,
		key: Ko(zo(e, n))
	})), o = /* @__PURE__ */ new Map();
	for (let { key: e } of a) o.set(e, (o.get(e) ?? 0) + 1);
	let s = /* @__PURE__ */ new Map();
	for (let { coId: e, key: t } of a) i.has(t) ? s.set(e, "existing") : (o.get(t) ?? 0) > 1 && s.set(e, "new");
	return s;
}, Jo = (e, t, n, r) => {
	let i = new Set(r.map((e) => Ko(e.name)));
	for (let r of e) {
		let e = zo(r, n);
		Y(t, r).kind === "new" && !Wo(e) && i.add(Ko(e));
	}
	let a = {};
	for (let r of e) {
		if (Y(t, r).kind !== "none") continue;
		let e = zo(r, n);
		Wo(e) || i.has(Ko(e)) || (i.add(Ko(e)), a[r.coId] = { kind: "new" });
	}
	return {
		...t,
		...a
	};
}, Yo = (e, t) => e.filter((e) => Y(t, e).kind !== "none").length, Xo = (e, t, n) => {
	let r = [], i = [];
	for (let a of e) {
		let e = Y(t, a);
		switch (e.kind) {
			case "none": break;
			case "new":
				r.push({
					coId: a.coId,
					label: a.label,
					name: zo(a, n).trim(),
					areaId: a.areaId
				}), i.push({
					coId: a.coId,
					label: a.label,
					target: { kind: "created" }
				});
				break;
			case "existing": i.push({
				coId: a.coId,
				label: a.label,
				target: {
					kind: "existing",
					uoId: e.uoId
				}
			});
		}
	}
	return {
		creates: r,
		assigns: i
	};
}, Zo = () => ({
	choices: {},
	edits: {},
	filter: "",
	saving: !1,
	failures: []
}), Qo = (e, t, n) => ({
	...e,
	choices: {
		...e.choices,
		[t]: n
	}
}), $o = (e, t) => (e.choices[t] ?? jo).kind === "none" ? { kind: "new" } : jo, es = (e, t) => ({
	...e,
	choices: t
}), ts = (e, t) => ({
	...e,
	filter: t
}), ns = (e, t, n) => ({
	...e,
	edits: {
		...e.edits,
		[t]: n
	}
}), rs = (e) => ({
	...e,
	saving: !0,
	failures: []
}), is = (e, t) => ({
	...e,
	choices: {},
	saving: !1,
	failures: t
}), as = rt, os = Qe, ss = tt, cs = (e, t) => {
	let { tip: n, closeTip: r } = e;
	return x`<div class="main-filter-wrap">
      <button
        type="button"
        class="main-filter-open"
        data-tip="act"
        aria-describedby=${n.id}
        aria-label="Filter"
        aria-expanded=${e.open ? "true" : "false"}
        aria-controls="main-filter"
        @click=${() => t.show()}
      >
        <svg class="menu-icon" viewBox="0 0 24 24" aria-hidden="true">
          <path d="${as}"></path>
        </svg></button
      >${n.desc}
      <div
        class="menu-list main-filter"
        id="main-filter"
        ?hidden=${!e.open}
        style=${e.pos ? `left: ${e.pos.left}px; top: ${e.pos.top}px; right: auto; margin-top: 0;` : ""}
      >
        <div
          class="main-filter-handle"
          @pointerdown=${(e) => t.startDrag(e)}
          @pointermove=${(e) => t.moveDrag(e)}
          @pointerup=${() => t.endDrag()}
          @pointercancel=${() => t.endDrag()}
        >
          <svg class="menu-entry-icon" viewBox="0 0 24 24" aria-hidden="true">
            <path d="${ss}"></path>
          </svg>
        </div>
        <div class="main-filter-row">
        <input
          type="search"
          class="dialog-filter-input main-filter-input"
          aria-label="Filter the main screen"
          placeholder="Filter…"
          .value=${e.text}
          @input=${(e) => {
		t.setText(e.target.value);
	}}
          @keydown=${(e) => {
		e.key === "Escape" && (e.preventDefault(), t.close());
	}}
        /><button
          type="button"
          class="main-filter-close"
          data-tip="act"
          aria-describedby=${r.id}
          aria-label="Close the filter"
          @click=${() => t.close()}
        >
          <svg class="menu-entry-icon" viewBox="0 0 24 24" aria-hidden="true">
            <path d="${os}"></path>
          </svg></button
        >${r.desc}
        </div>
      </div>
    </div>`;
}, ls = { reason: null }, us = { reason: "Choose where to plug it in first" }, ds = { reason: "Choose where to move it first" }, fs = { reason: "Tick or untick something first" }, ps = { reason: "Tick a row first" }, ms = { reason: "Fix the marked rows first" }, hs = Je, gs = "Creates the Wall Sockets now; adds the links to the batch, which take effect on Commit", _s = {
	blank: "The Wall Socket needs a name.",
	existing: "A Wall Socket with this name already exists. Choose a different name.",
	new: "Another new Wall Socket has this name. Choose a different name."
}, vs = (e, t, n, r) => {
	let { dialog: i } = t, a = Y(i.choices, e);
	if (a.kind === "none") return "";
	let o = Vo(a), s = Vo({ kind: "new" }), c = `wall-batch-${e.coId}`, l = Uo(e, t.state, t.areaNames), u = (t, n) => x`
      <label class="choice-row">
        <input
          type="radio"
          name=${c}
          value=${t}
          .checked=${t === o}
          ?disabled=${i.saving}
          @change=${() => r.chooseRow(e.coId, t)}
        />
        ${n}
      </label>
    `, d = a.kind === "new";
	return x`
      <div class="wall-batch-options ${A("small-text")}">
      ${u(s, "New")}
      <input
        type="text"
        class="from-names-name"
        data-id=${e.coId}
        aria-label="New Wall Socket name for ${e.label}"
        .value=${zo(e, i.edits)}
        ?readonly=${!d || i.saving}
        tabindex=${d && !i.saving ? 0 : -1}
        @input=${(t) => r.editName(e.coId, t.target.value)}
      />${n === null ? "" : x`<p class="from-names-note from-names-error ${k("dialog-field-note")} ${A("error-text")}"><svg class="from-names-error-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${hs}"></path></svg><span>${_s[n]}</span></p>`}
      ${l.map((e) => u(e.value, e.label))}
      </div>
    `;
}, ys = (e, t, n, r) => {
	if (!e) return x`<dialog class="wall-batch-dialog ${M("modal-dialog-box")}" @close=${() => t.close()}></dialog>`;
	let { dialog: i, state: a, rows: o } = e, s = i.choices, c = Go(o, s, i.edits), l = qo(o, s, i.edits, a.uos), u = Yo(o, s), d = Lo(o, s, i.filter);
	return x`
      <dialog
        class="wall-batch-dialog ${M("modal-dialog-box")}"
        @close=${() => t.close()}
        @cancel=${(e) => t.cancel(e)}
      >
        <div class="dialog-body">
          ${j("Wall Sockets for Smart Devices", r)}
          ${o.length === 0 ? x`<p class=${A("supporting-text")}>Every Smart Device already has a Wall Socket.</p>` : x`
                <div class="from-names-toolbar">
                  ${n.renderDialogFilter(i.filter, i.saving, (e) => t.setFilter(e))}
                  <button
                    class="plain-btn"
                    ?disabled=${i.saving}
                    @click=${() => t.setChoices(Jo(d, s, i.edits, a.uos))}
                  >
                    Tick all
                  </button>
                  <button class="plain-btn" ?disabled=${i.saving} @click=${() => t.setChoices({})}>
                    Untick all
                  </button>
                  <span class="from-names-counts ${k("dialog-field-note")}">
                    ${u} of ${o.length} ticked${d.length < o.length ? x` · ${d.length} shown` : ""}${l.size > 0 ? x` · <span class="from-names-error-count ${A("error-text")}">${l.size} duplicate${l.size === 1 ? "" : "s"}</span>` : ""}${c.size > 0 ? x` · <span class="from-names-error-count ${A("error-text")}">${c.size} need${c.size === 1 ? "s" : ""} a name</span>` : ""}
                  </span>
                </div>
                <div class="from-names-scroll">
                  <table class="from-names-table">
                    <thead>
                      <tr>
                        <th class=${k("column-heading")}>Room</th>
                        <th class=${k("column-heading")}></th>
                        <th class=${k("column-heading")}>Smart Device</th>
                        <th class="from-names-col-name ${k("column-heading")}">Wall Socket</th>
                      </tr>
                    </thead>
                    <tbody>
                      ${Ro(d).map((n) => n.rows.map((r, a) => x`
                            <tr>
                              ${a === 0 ? x`<td class="from-names-integration" rowspan=${n.rows.length}>
                                    <span class=${A("emphasis")}>${Po(n.areaName)}</span>
                                  </td>` : ""}
                              <td>
                                <label class="choice-row">
                                  <input
                                    type="checkbox"
                                    aria-label="Give ${r.label} a Wall Socket"
                                    .checked=${Y(s, r).kind !== "none"}
                                    ?disabled=${i.saving}
                                    @change=${() => t.toggleRow(r.coId)}
                                  />
                                </label>
                              </td>
                              <td class="from-names-ha-name ${k("dialog-field-note")}">${Fo(r)}</td>
                              <td class="from-names-col-name">
                                ${vs(r, e, c.has(r.coId) ? "blank" : l.get(r.coId) ?? null, t)}
                              </td>
                            </tr>
                          `))}
                    </tbody>
                  </table>
                  ${d.length === 0 ? x`<p class=${A("supporting-text")}>${tr}</p>` : ""}
                </div>
              `}
          ${i.failures.map((e) => x`<p class="error ${A("error-text")}">${e.label}: ${e.message}</p>`)}
        </div>
        <div class="dialog-actions">
          <button ?disabled=${i.saving} @click=${() => t.close()}>Cancel</button>
          ${n.renderStagingButton({
		label: `Apply ${u}`,
		tip: gs,
		className: "go",
		disabled: i.saving ? ls : u === 0 ? ps : c.size > 0 || l.size > 0 ? ms : !1,
		onClick: () => t.apply()
	})}
        </div>
      </dialog>
    `;
}, bs = (e) => e.candidates.some((e) => e.disabledBy === null), xs = (e) => {
	let t = new Set(e.candidates.map((e) => e.action));
	return t.size === 0 || [...t].every((e) => e === "appliance_into_socket" || e === "appliance_into_appliance_socket") ? "Appliance" : [...t].every((e) => e === "co_into_co_socket" || e === "co_into_appliance_socket") ? "Smart Device" : "Plug in";
}, Ss = (e) => Array.from(new Set(e.candidates.filter((e) => e.disabledBy === null).map((e) => e.uoName).filter((e) => e !== null))).sort(L), Cs = (e, t) => {
	let n = /* @__PURE__ */ new Map();
	for (let r of e.candidates) r.disabledBy === null && r.coId !== null && r.coAlias !== null && (t === null || r.uoName === t) && (n.has(r.coId) || n.set(r.coId, {
		alias: r.coAlias,
		place: r.groupContext ?? r.context
	}));
	let r = /* @__PURE__ */ new Map();
	for (let { alias: e } of n.values()) r.set(e, (r.get(e) ?? 0) + 1);
	return Array.from(n, ([e, { alias: t, place: n }]) => ({
		coId: e,
		alias: t,
		text: (r.get(t) ?? 0) > 1 ? `${t} (${N(n)})` : t
	})).sort((e, t) => L(e.alias, t.alias) || L(e.text, t.text) || e.coId.localeCompare(t.coId)).map(({ coId: e, text: t }) => ({
		coId: e,
		text: t
	}));
}, ws = "Already powering:", Ts = "Powering:", Es = (e) => `${e}:`, Ds = (e) => `${e.label}${e.disabledBy ? ` — ${e.disabledBy.kind === "current" ? "current" : e.disabledBy.name}` : e.note === null ? "" : " —"}`, Os = (e) => e.context === null ? null : `(${e.context})`, ks = (e) => e.groupContext === null ? null : `(${e.groupContext})`, As = (e) => [
	e.groupLabel === null ? "" : Es(e.groupLabel),
	ks(e) ?? "",
	Ds(e),
	Os(e) ?? "",
	e.note === null ? "" : `${ws} ${e.note}`
], js = (e, t) => e.trim() === "" || ir(e, t()), Ms = { kind: "available" }, Ns = (e) => e.kind === "co" ? `co:${e.coId}` : e.kind, Ps = (e) => e === "all" ? { kind: "all" } : e.startsWith("co:") ? {
	kind: "co",
	coId: e.slice(3)
} : Ms, Fs = {
	room: null,
	co: null
}, Is = (e) => e.disabledBy === null || e.groupLabel !== null, Ls = (e, t) => e === null ? Is(t) : e.kind === "all" || e.kind === "available" && t.disabledBy === null || e.kind === "co" && (t.coId === null || t.coId === e.coId), Rs = (e) => e.candidates.filter(Is), zs = (e) => e.view === "picker" ? new Set(e.selectedId === null ? [] : [e.selectedId]) : /* @__PURE__ */ new Set([...e.rows.filter((t) => !e.selectedIds.has(t.deviceId)).map((e) => e.deviceId), ...e.selectedCandidateIds]), Bs = (e) => ({
	...e,
	pinned: zs(e)
}), Vs = (e, t, n) => e.pinned.has(t) || n.has(t), Hs = (e, t, n) => Vs(e, t.id, zs(e)) || (n.room === null || t.uoName === n.room) && Ls(n.co, t) && js(e.filter, () => As(t)), Us = (e, t) => e.candidates.filter((n) => Hs(e, n, t)), Ws = (e) => new Set(e.map((e) => e.kind)).size > 1, Gs = (e, t) => t ? `(${e === "co" ? "Smart Device" : "Appliance"})` : null, Ks = (e, t) => [
	e.label,
	Gs(e.kind, t) ?? "",
	e.powering.length === 0 ? "" : `${Ts} ${e.powering.join(", ")}`
], qs = (e, t) => [e.label, Gs(e.kind, t) ?? ""], Js = (e) => {
	let t = Ws(e.rows), n = zs(e);
	return e.rows.filter((r) => Vs(e, r.deviceId, n) || js(e.filter, () => Ks(r, t)));
}, Ys = (e) => {
	let t = Ws(e.candidates), n = zs(e);
	return e.candidates.filter((r) => Vs(e, r.deviceId, n) || js(e.filter, () => qs(r, t)));
}, Xs = {
	appliance_into_socket: {
		wsType: "outlet_binder/create_plugged_into",
		plugField: "appliance_id",
		socketField: "co_socket_id"
	},
	appliance_into_appliance_socket: {
		wsType: "outlet_binder/assign_appliance_to_appliance_socket",
		plugField: "appliance_id",
		socketField: "appliance_socket_id"
	},
	co_into_uo: {
		wsType: "outlet_binder/assign_co_to_uo",
		plugField: "co_id",
		socketField: "uo_id"
	},
	co_into_co_socket: {
		wsType: "outlet_binder/assign_co_to_co_socket",
		plugField: "co_id",
		socketField: "co_socket_id"
	},
	co_into_appliance_socket: {
		wsType: "outlet_binder/assign_co_to_appliance_socket",
		plugField: "co_id",
		socketField: "appliance_socket_id"
	}
}, Zs = (e, t) => {
	let n = Xs[t.action], r = e.kind === "co_socket" || e.kind === "appliance_socket";
	return {
		type: n.wsType,
		[n.plugField]: r ? t.id : e.subjectId,
		[n.socketField]: r ? e.subjectId : t.id
	};
}, Qs = {
	co: {
		plug: "outlet_binder/assign_co_to_uo",
		unplug: "outlet_binder/unassign_co_from_uo",
		deviceField: "co_id"
	},
	appliance: {
		plug: "outlet_binder/assign_appliance_to_uo",
		unplug: "outlet_binder/unassign_appliance_from_uo",
		deviceField: "appliance_id"
	}
}, $s = (e, t) => {
	let n = Qs[t.kind];
	return {
		type: n.plug,
		[n.deviceField]: t.deviceId,
		uo_id: e
	};
}, ec = (e) => {
	let t = Qs[e.kind];
	return {
		type: t.unplug,
		[t.deviceField]: e.deviceId
	};
}, tc = (e, t) => t?.kind === "uo" ? e.uoNames.get(t.id) ?? t.id : null, nc = (e, t) => {
	if (t === void 0) return null;
	switch (t.kind) {
		case "uo": return e.uoNames.get(t.id) ?? t.id;
		case "co_socket": {
			let n = e.socketsById.get(t.id);
			return n === void 0 ? null : V(e, n);
		}
		case "appliance_socket": {
			let n = e.applianceSocketsById.get(t.id);
			return n === void 0 ? null : Sr(e, n);
		}
		case "nowhere": return null;
	}
}, rc = (e, t) => {
	let n = nc(e, t);
	if (n === null || t === void 0) return null;
	switch (t.kind) {
		case "uo": return {
			text: n,
			target: ri(e, t.id)
		};
		case "co_socket": return {
			text: n,
			target: ai(e, t.id)
		};
		case "appliance_socket": {
			let r = e.applianceSocketsById.get(t.id);
			return {
				text: n,
				target: r === void 0 ? null : W(e, r.appliance_id)
			};
		}
		case "nowhere": return null;
	}
}, ic = (e, t) => t?.kind === "co_socket" ? e.socketsById.get(t.id)?.co_id ?? null : null, ac = (e, t) => {
	let n = e.cosById.get(t);
	return n === void 0 ? null : nc(e, z(n));
}, oc = (e, t) => {
	let n = e.appliancesById.get(t);
	return n === void 0 ? null : nc(e, B(n));
}, sc = (e, t) => e.coNames.get(t) ?? t, cc = (e, t) => e.applianceNames.get(t) ?? t, lc = (e, t) => {
	let n = ac(e, t.co_id);
	return `${V(e, t)}${n === null ? "" : ` (${n})`}`;
}, uc = (e, t) => {
	let n = oc(e, t.appliance_id);
	return `${Sr(e, t)}${n === null ? "" : ` (${n})`}`;
}, dc = (e) => [...e].sort((e, t) => L(e.label, t.label)), fc = (e) => {
	let t = e.findIndex((e) => e.disabledBy?.kind === "current");
	if (t === -1) return e;
	let n = e[t].groupKey;
	if (n === null) return e;
	let r = t;
	for (; r > 0 && e[r - 1].groupKey === n;) --r;
	let i = t;
	for (; i < e.length - 1 && e[i + 1].groupKey === n;) i += 1;
	let a = e.slice(r, i + 1), o = [...e.slice(0, r), ...e.slice(i + 1)];
	return [...a, ...o];
}, pc = (e, t) => {
	let n = Array.from(e.socketsById.values()).filter((e) => !t.excludeDeviceIds.has(e.co_id)).map((n) => {
		let r = e.cosById.get(n.co_id);
		return {
			id: n.co_socket_id,
			ownerId: n.co_id,
			ownerName: sc(e, n.co_id),
			ownerPlace: ac(e, n.co_id),
			ownerUo: t.includeUoName ? tc(e, r === void 0 ? void 0 : z(r)) : null,
			ownerSocketCount: (e.socketsByCo.get(n.co_id) ?? []).length,
			socketLabel: n.alias,
			fullLabel: lc(e, n),
			holder: yr(n, e),
			action: t.coAction,
			nonSmart: !1
		};
	}), r = Array.from(e.applianceSocketsById.values()).filter((e) => !t.excludeDeviceIds.has(e.appliance_id)).map((n) => {
		let r = e.appliancesById.get(n.appliance_id);
		return {
			id: n.appliance_socket_id,
			ownerId: n.appliance_id,
			ownerName: cc(e, n.appliance_id),
			ownerPlace: oc(e, n.appliance_id),
			ownerUo: t.includeUoName ? tc(e, r === void 0 ? void 0 : B(r)) : null,
			ownerSocketCount: (e.socketsByAppliance.get(n.appliance_id) ?? []).length,
			socketLabel: String(n.position),
			fullLabel: uc(e, n),
			holder: yr(n, e),
			action: t.applianceAction,
			nonSmart: !0
		};
	});
	return fc([...n, ...r].sort((e, t) => L(e.ownerName, t.ownerName) || e.ownerId.localeCompare(t.ownerId) || L(e.socketLabel, t.socketLabel)).map((e) => {
		let n = e.id === t.currentSocketId ? { kind: "current" } : e.holder === null ? null : {
			kind: "occupied",
			name: N(e.holder.name)
		}, r = e.ownerSocketCount > 1;
		return {
			id: e.id,
			label: r ? e.socketLabel : e.ownerName,
			fullLabel: e.fullLabel,
			context: r ? null : e.ownerPlace,
			disabledBy: n,
			groupLabel: r ? e.ownerName : null,
			groupContext: r ? e.ownerPlace : null,
			groupKey: r ? e.ownerId : null,
			note: null,
			action: e.action,
			nonSmart: e.nonSmart,
			uoName: e.ownerUo,
			coAlias: e.ownerName,
			coId: e.ownerId
		};
	}));
}, mc = (e, t) => {
	let n = B(e), r = pc(t, {
		currentSocketId: n.kind === "co_socket" || n.kind === "appliance_socket" ? n.id : null,
		excludeDeviceIds: /* @__PURE__ */ new Set([e.appliance_id, ...yc(t, e.appliance_id)]),
		coAction: "appliance_into_socket",
		applianceAction: "appliance_into_appliance_socket",
		includeUoName: !0
	}), i = n.kind === "co_socket" ? t.socketsById.get(n.id) : void 0, a = n.kind === "appliance_socket" ? t.applianceSocketsById.get(n.id) : void 0, o = n.kind === "uo" ? t.uoNames.get(n.id) ?? n.id : null;
	return {
		view: "picker",
		kind: "appliance",
		subjectId: e.appliance_id,
		subjectLabel: e.name,
		linked: n.kind !== "nowhere",
		currentLabel: i ? {
			text: lc(t, i),
			target: ii(t, i.co_id)
		} : a ? {
			text: uc(t, a),
			target: W(t, a.appliance_id)
		} : o !== null && n.kind === "uo" ? {
			text: o,
			target: ri(t, n.id)
		} : null,
		currentHaDevice: i?.co_id ?? null,
		subjectHaDevice: null,
		powering: hc(t, t.socketsByAppliance.get(e.appliance_id) ?? []),
		contextLabel: null,
		candidates: r,
		selectedId: null,
		filter: "",
		pinned: /* @__PURE__ */ new Set(),
		unlink: n.kind === "nowhere" ? null : {
			wsType: n.kind === "uo" ? "outlet_binder/unassign_appliance_from_uo" : n.kind === "appliance_socket" ? "outlet_binder/unassign_appliance_from_appliance_socket" : "outlet_binder/unplug_plugged_into",
			payload: { appliance_id: e.appliance_id },
			label: `Unplug ${e.name}`
		},
		saving: !1,
		error: null
	};
}, hc = (e, t) => t.flatMap((t) => {
	let n = yr(t, e);
	return n === null ? [] : [{
		text: N(n.name),
		target: si(t, e)
	}];
}), gc = (e, t) => hc(e, e.socketsByCo.get(t) ?? []), _c = (e, t) => gc(e, t).map((e) => e.text), vc = (e, t) => hc(e, e.socketsByAppliance.get(t) ?? []).map((e) => e.text), yc = (e, t) => {
	let n = /* @__PURE__ */ new Set(), r = (t) => {
		let n = e.cosById.get(t);
		if (n !== void 0) return z(n);
		let r = e.appliancesById.get(t);
		return r === void 0 ? void 0 : B(r);
	}, i = (t) => {
		switch (t.kind) {
			case "co_socket": return e.socketsById.get(t.id)?.co_id;
			case "appliance_socket": return e.applianceSocketsById.get(t.id)?.appliance_id;
			case "uo":
			case "nowhere": return;
		}
	}, a = [...Array.from(e.cosById.values(), (e) => ({
		id: e.co_id,
		place: z(e)
	})), ...Array.from(e.appliancesById.values(), (e) => ({
		id: e.appliance_id,
		place: B(e)
	}))];
	for (let e of a) {
		let a = [e.id], o = e.place;
		for (; o !== void 0;) {
			let e = i(o);
			if (e === void 0 || a.includes(e)) break;
			if (e === t) {
				for (let e of a) n.add(e);
				break;
			}
			a.push(e), o = r(e);
		}
	}
	return n;
}, bc = (e) => {
	switch (e) {
		case "co_into_uo": return "outlets";
		case "co_into_co_socket":
		case "co_into_appliance_socket":
		case "appliance_into_socket":
		case "appliance_into_appliance_socket": return "sockets";
	}
}, xc = (e) => ({
	outlets: e.filter((e) => bc(e.action) === "outlets"),
	sockets: e.filter((e) => bc(e.action) === "sockets")
}), Sc = (e, t) => {
	let n = z(e), r = n.kind === "uo" ? n.id : null, i = n.kind === "co_socket" || n.kind === "appliance_socket" ? n.id : null, a = dc(Array.from(t.uosById.values()).filter((e) => e.uo_id !== r).map((e) => {
		let n = t.cosByUo.get(e.uo_id) ?? [], r = n.length === 0 ? null : n.map((e) => e.alias).join(", ");
		return {
			id: e.uo_id,
			label: e.name,
			fullLabel: e.name,
			context: null,
			disabledBy: null,
			groupLabel: null,
			groupContext: null,
			groupKey: null,
			note: r,
			action: "co_into_uo",
			nonSmart: !1,
			uoName: null,
			coAlias: null,
			coId: null
		};
	})), o = e.has_plug ? [...a, ...pc(t, {
		currentSocketId: i,
		excludeDeviceIds: /* @__PURE__ */ new Set([e.co_id, ...yc(t, e.co_id)]),
		coAction: "co_into_co_socket",
		applianceAction: "co_into_appliance_socket",
		includeUoName: !1
	})] : [], s = r === null ? void 0 : t.uosById.get(r), c = n.kind === "co_socket" ? t.socketsById.get(n.id) : void 0, l = n.kind === "appliance_socket" ? t.applianceSocketsById.get(n.id) : void 0;
	return {
		view: "picker",
		kind: "co",
		subjectId: e.co_id,
		subjectLabel: e.alias,
		linked: n.kind !== "nowhere",
		currentLabel: s ? {
			text: s.name,
			target: {
				kind: "uo",
				entity: s
			}
		} : c ? {
			text: lc(t, c),
			target: ii(t, c.co_id)
		} : l ? {
			text: uc(t, l),
			target: W(t, l.appliance_id)
		} : null,
		currentHaDevice: s ? null : c?.co_id ?? null,
		subjectHaDevice: e.co_id,
		powering: gc(t, e.co_id),
		contextLabel: null,
		candidates: o,
		selectedId: null,
		filter: "",
		pinned: /* @__PURE__ */ new Set(),
		unlink: n.kind === "uo" ? {
			wsType: "outlet_binder/unassign_co_from_uo",
			payload: { co_id: e.co_id },
			label: `Unplug from ${s?.name ?? N(null)}`
		} : n.kind === "co_socket" ? {
			wsType: "outlet_binder/unassign_co_from_co_socket",
			payload: { co_id: e.co_id },
			label: `Unplug from ${N(c ? t.coNames.get(c.co_id) ?? null : null)}`
		} : n.kind === "appliance_socket" ? {
			wsType: "outlet_binder/unassign_co_from_appliance_socket",
			payload: { co_id: e.co_id },
			label: `Unplug from ${N(l ? t.applianceNames.get(l.appliance_id) ?? null : null)}`
		} : null,
		saving: !1,
		error: null
	};
}, Cc = (e, t) => {
	let n = (e, t) => (n) => ({
		id: n.id,
		label: n.label,
		fullLabel: n.label,
		context: null,
		disabledBy: null,
		groupLabel: t,
		groupContext: null,
		groupKey: t,
		note: null,
		action: e,
		nonSmart: !1,
		uoName: null,
		coAlias: null,
		coId: null
	}), r = dc(Array.from(t.appliancesById.values()).filter((n) => n.appliance_id !== e.ownerId && B(n).kind === "nowhere" && !yc(t, n.appliance_id).has(e.ownerId)).map((e) => ({
		id: e.appliance_id,
		label: e.name
	}))), i = dc(Array.from(t.cosById.values()).filter((n) => n.has_plug && n.co_id !== e.ownerId && z(n).kind === "nowhere" && !yc(t, n.co_id).has(e.ownerId)).map((e) => ({
		id: e.co_id,
		label: e.alias
	}))), a = r.length > 0 && i.length > 0, o = [...r.map(n(e.applianceAction, a ? "Appliances" : null)), ...i.map(n(e.coAction, a ? "Smart Devices" : null))];
	return {
		view: "picker",
		kind: e.kind,
		subjectId: e.subjectId,
		subjectLabel: e.subjectLabel,
		linked: !1,
		currentLabel: null,
		currentHaDevice: null,
		subjectHaDevice: e.subjectHaDevice,
		powering: [],
		contextLabel: {
			placeName: rc(t, e.place),
			placeHaDevice: ic(t, e.place)
		},
		candidates: o,
		selectedId: o.length === 1 ? o[0].id : null,
		filter: "",
		pinned: /* @__PURE__ */ new Set(),
		unlink: null,
		saving: !1,
		error: null
	};
}, wc = (e, t) => {
	let n = N(e.holder.name), r = e.sock.plugged_into_appliance_id !== null;
	return {
		view: "picker",
		kind: e.kind,
		subjectId: e.subjectId,
		subjectLabel: e.subjectLabel,
		linked: !0,
		currentLabel: {
			text: n,
			target: si(e.sock, t)
		},
		currentHaDevice: r ? null : e.holder.id,
		subjectHaDevice: null,
		powering: [],
		contextLabel: null,
		candidates: [],
		selectedId: null,
		filter: "",
		pinned: /* @__PURE__ */ new Set(),
		unlink: r ? {
			wsType: e.applianceUnplugWsType,
			payload: { appliance_id: e.holder.id },
			label: `Unplug ${n}`
		} : {
			wsType: e.coUnplugWsType,
			payload: { co_id: e.holder.id },
			label: `Unplug ${n}`
		},
		saving: !1,
		error: null
	};
}, Tc = (e, t) => {
	let n = yr(e, t);
	if (n !== null) return wc({
		kind: "co_socket",
		subjectId: e.co_socket_id,
		subjectLabel: V(t, e),
		sock: e,
		holder: n,
		applianceUnplugWsType: "outlet_binder/unplug_plugged_into",
		coUnplugWsType: "outlet_binder/unassign_co_from_co_socket"
	}, t);
	let r = t.cosById.get(e.co_id);
	return Cc({
		kind: "co_socket",
		subjectId: e.co_socket_id,
		ownerId: e.co_id,
		subjectLabel: V(t, e),
		subjectHaDevice: e.co_id,
		place: r === void 0 ? void 0 : z(r),
		applianceAction: "appliance_into_socket",
		coAction: "co_into_co_socket"
	}, t);
}, Ec = (e, t) => {
	let n = yr(e, t), r = Sr(t, e);
	if (n !== null) return wc({
		kind: "appliance_socket",
		subjectId: e.appliance_socket_id,
		subjectLabel: r,
		sock: e,
		holder: n,
		applianceUnplugWsType: "outlet_binder/unassign_appliance_from_appliance_socket",
		coUnplugWsType: "outlet_binder/unassign_co_from_appliance_socket"
	}, t);
	let i = t.appliancesById.get(e.appliance_id);
	return Cc({
		kind: "appliance_socket",
		subjectId: e.appliance_socket_id,
		ownerId: e.appliance_id,
		subjectLabel: r,
		subjectHaDevice: null,
		place: i === void 0 ? void 0 : B(i),
		applianceAction: "appliance_into_appliance_socket",
		coAction: "co_into_appliance_socket"
	}, t);
}, Dc = (e, t) => {
	let n = (e, t) => (e.kind === t.kind ? 0 : e.kind === "co" ? -1 : 1) || L(e.label, t.label), r = [...(t.cosByUo.get(e.uo_id) ?? []).map((e) => ({
		deviceId: e.co_id,
		kind: "co",
		label: e.alias,
		powering: _c(t, e.co_id)
	})), ...(t.appliancesByUo.get(e.uo_id) ?? []).map((e) => ({
		deviceId: e.appliance_id,
		kind: "appliance",
		label: e.name,
		powering: vc(t, e.appliance_id)
	}))].sort(n), i = [...Array.from(t.cosById.values()).filter((e) => e.has_plug && z(e).kind === "nowhere").map((e) => ({
		deviceId: e.co_id,
		kind: "co",
		label: e.alias
	})), ...Array.from(t.appliancesById.values()).filter((e) => B(e).kind === "nowhere").map((e) => ({
		deviceId: e.appliance_id,
		kind: "appliance",
		label: e.name
	}))].sort(n);
	return {
		view: "multi",
		kind: "uo",
		subjectId: e.uo_id,
		subjectLabel: e.name,
		rows: r,
		selectedIds: new Set(r.map((e) => e.deviceId)),
		failures: [],
		candidates: i,
		selectedCandidateIds: /* @__PURE__ */ new Set(),
		candidateFailures: [],
		filter: "",
		pinned: /* @__PURE__ */ new Set(),
		saving: !1,
		error: null
	};
}, Oc = (e) => {
	switch (e.kind) {
		case "appliance": return B(e.entity).kind !== "nowhere";
		case "co": return z(e.entity).kind !== "nowhere";
		case "co_socket":
		case "appliance_socket": return e.entity.occupant_device_id !== null;
		case "uo": return vr(e.entity);
	}
}, kc = (e, t) => {
	switch (e.kind) {
		case "co": {
			let t = z(e.entity).kind;
			return t === "co_socket" || t === "appliance_socket" ? "hosted" : "unplug";
		}
		case "co_socket":
		case "appliance_socket": {
			let n = e.entity.plugged_into_appliance_id;
			return n === null || (t.appliancesById.get(n)?.socket_count ?? 0) > 0 ? "hosting" : "unplug";
		}
		case "appliance": {
			let t = B(e.entity).kind;
			return e.entity.socket_count > 0 && (t === "co_socket" || t === "appliance_socket") ? "hosted" : "unplug";
		}
		case "uo": return "unplug";
	}
}, Ac = (e, t) => {
	switch (e.kind) {
		case "appliance": return e.entity.name;
		case "co": return e.entity.alias;
		case "co_socket": return V(t, e.entity);
		case "appliance_socket": return Sr(t, e.entity);
	}
}, jc = {
	appliance: {
		one: "Appliance",
		many: "Appliances"
	},
	co: {
		one: "Smart Device",
		many: "Smart Devices"
	}
}, Mc = {
	uo: {
		one: "Wall Socket",
		many: "Wall Sockets"
	},
	co_socket: {
		one: "Smart Device socket",
		many: "Smart Device sockets"
	},
	appliance_socket: {
		one: "Appliance socket",
		many: "Appliance sockets"
	}
}, Nc = (e, t, n) => {
	let [r] = e;
	if (e.length === 1 && r !== void 0) return {
		label: "Available",
		value: t(r)
	};
	if (n === void 0) return {
		label: "Available",
		value: String(e.length)
	};
	let { kindOf: i, nouns: a } = n, o = /* @__PURE__ */ new Map();
	for (let t of e) {
		let e = i(t);
		o.set(e, (o.get(e) ?? 0) + 1);
	}
	let s = Object.keys(a).filter((e) => o.has(e)), c = String(e.length);
	return s.length < 2 ? {
		label: "Available",
		value: c
	} : {
		label: "Available",
		value: c,
		items: s.map((e) => {
			let t = o.get(e) ?? 0;
			return `${t} ${t === 1 ? a[e].one : a[e].many}`;
		})
	};
}, Pc = (e, t) => {
	switch (e.kind) {
		case "uo": return F(t.uoNames, e.id);
		case "co_socket": {
			let n = t.socketsById.get(e.id);
			return n === void 0 ? N(null) : lc(t, n);
		}
		case "appliance_socket": {
			let n = t.applianceSocketsById.get(e.id);
			return n === void 0 ? N(null) : uc(t, n);
		}
		case "nowhere": return N(null);
	}
}, Fc = (e, t) => e.kind === "co_socket" ? xr(t, e.entity) : e.kind === "appliance_socket" ? Cr(t, e.entity) : Ac(e, t), Ic = {
	appliance: "Nothing to plug into",
	co: "Add a Wall Socket first",
	co_socket: "Nothing to plug in",
	appliance_socket: "Nothing to plug in"
}, Lc = (e, t) => {
	let n = Dc(e.entity, t), r = n.candidates.length, i = n.rows.length, a = Oc(e), o = r === 0 && i === 0, s = e.entity.name, c = Nc(n.candidates, (e) => e.label, {
		kindOf: (e) => e.kind,
		nouns: jc
	}), l = {
		label: "Plugged in",
		value: n.rows.map((e) => e.label).join(", ")
	}, u = o ? {
		action: "No devices to plug in or unplug",
		blocked: !0
	} : r > 0 ? i > 0 ? {
		action: `Plug in, or unplug ${i}`,
		attrs: [c, l]
	} : {
		action: "Plug in",
		attrs: [c]
	} : {
		action: "Unplug",
		attrs: [l]
	};
	return {
		linked: a,
		disabled: o,
		iconKind: a ? "unplug" : "socket",
		hover: J("uo", s, u),
		ariaLabel: Wc("uo", r > 0 || o, s)
	};
}, Rc = (e, t) => ({
	linked: !1,
	disabled: !0,
	iconKind: "plug",
	hover: J("co", e, {
		action: "Fixed in place",
		blocked: !0
	}),
	ariaLabel: Wc("co", !0, t)
}), zc = (e) => e === "co_into_co_socket" || e === "co_into_appliance_socket" ? "co" : "appliance", Bc = (e) => ({
	count: e.length,
	attr: Nc(e, (e) => e.fullLabel, {
		kindOf: (e) => zc(e.action),
		nouns: jc
	})
}), Vc = {
	co_socket: (e, t) => Bc(Tc(e.entity, t).candidates),
	appliance_socket: (e, t) => Bc(Ec(e.entity, t).candidates),
	appliance: (e, t) => {
		let n = mc(e.entity, t).candidates.filter((e) => e.disabledBy === null);
		return {
			count: n.length,
			attr: Nc(n, (e) => e.fullLabel)
		};
	},
	co: (e, t) => {
		let n = Sc(e.entity, t).candidates.filter((e) => e.disabledBy === null);
		return {
			count: n.length,
			attr: Nc(n, (e) => e.fullLabel, {
				kindOf: (e) => e.action === "co_into_co_socket" ? "co_socket" : e.action === "co_into_appliance_socket" ? "appliance_socket" : "uo",
				nouns: Mc
			})
		};
	}
}, Hc = (e, t) => {
	if (Oc(e)) return null;
	let n = Vc[e.kind];
	return n(e, t);
}, Uc = (e, t) => {
	if (e.kind === "uo") return Lc(e, t);
	let n = Oc(e), r = Ac(e, t), i = Fc(e, t);
	if (e.kind === "co" && !e.entity.has_plug) return Rc(r, i);
	let a = e.kind === "co_socket" || e.kind === "appliance_socket", o = n ? kc(e, t) : a ? "socket" : "plug", s = Hc(e, t), c = n && (e.kind === "appliance" || e.kind === "co") && bs(e.kind === "appliance" ? mc(e.entity, t) : Sc(e.entity, t)), l = s?.count === 0, u = s === null ? {
		action: c ? "Unplug / Move" : "Unplug",
		attrs: [e.kind === "co_socket" ? {
			label: "Plugged in",
			value: Tc(e.entity, t).currentLabel?.text ?? N(null)
		} : e.kind === "appliance_socket" ? {
			label: "Plugged in",
			value: Ec(e.entity, t).currentLabel?.text ?? N(null)
		} : {
			label: "Plugged into",
			value: Pc(e.kind === "appliance" ? B(e.entity) : z(e.entity), t)
		}]
	} : s.count === 0 ? {
		action: Ic[e.kind],
		blocked: !0
	} : {
		action: "Plug in",
		attrs: [s.attr]
	};
	return {
		linked: n,
		disabled: l,
		iconKind: o,
		hover: J(e.kind, r, u),
		ariaLabel: Wc(e.kind, !n, i)
	};
}, Wc = (e, t, n) => e === "co_socket" || e === "appliance_socket" || e === "uo" ? `${t ? "Plug into" : "Unplug from"} ${n}` : `${t ? "Plug in" : "Unplug"} ${n}`, Gc = (e) => e.saving || e.selectedIds.size === e.rows.length && e.selectedCandidateIds.size === 0, Kc = () => {
	let e = !1;
	return {
		next: () => e,
		recordSuccess: () => {
			e = !0;
		}
	};
}, qc = (e, t, n) => {
	let { failures: r, candidateFailures: i, filter: a } = n, o = Dc(e, t), s = new Set(r.map((e) => e.deviceId)), c = new Set(i.map((e) => e.deviceId));
	return Bs({
		...o,
		selectedIds: new Set(o.rows.map((e) => e.deviceId).filter((e) => !s.has(e))),
		failures: r,
		selectedCandidateIds: new Set(o.candidates.map((e) => e.deviceId).filter((e) => c.has(e))),
		candidateFailures: i,
		filter: a
	});
}, Jc = async (e, t) => {
	let n = Kc(), r = [];
	for (let i of e) {
		if ("failed" in i) {
			r.push({
				item: i.item,
				error: i.failed
			});
			continue;
		}
		try {
			await t({
				...i.message,
				continue_group: n.next()
			}), n.recordSuccess();
		} catch (e) {
			r.push({
				item: i.item,
				error: e
			});
		}
	}
	return r;
}, Yc = (e) => e === "co_socket" || e === "appliance_socket", Xc = (e) => e.linked ? bs(e) ? "Unplug / Move:" : e.kind === "appliance_socket" ? "Socket:" : `${K[e.kind]}:` : Yc(e.kind) ? "Plug in to socket:" : "Plug in:", Zc = (e, t) => e.unlink ? "Move to…" : t ? "Into a socket in:" : Yc(e.kind) ? `${xs(e)}:` : "Into:", Qc = (e) => e.saving ? "busy" : e.selectedId === null ? e.unlink ? "choose_move" : "choose_plug_in" : null, $c = (e, t) => {
	let n = e.kind === "appliance", r = n ? Ss(e) : [], i = n || e.kind === "co" ? Cs(e, n ? t.room : null) : [], a = r.length > 0 || i.length > 0, o = n && a, s = Rs(e).length;
	return {
		titleLabel: Xc(e),
		roomOptions: r,
		coOptions: i,
		hasFilters: a,
		showsDropdownsInBar: o,
		visible: Us(e, a ? {
			room: n ? t.room : null,
			co: t.co
		} : Fs),
		offeredCount: s,
		hasFilterBar: o || s > 1,
		currentWord: s > 0 ? "Plugged into:" : "Currently:",
		loneCandidate: s === 1 && Yc(e.kind),
		listHeading: Zc(e, o),
		socketsHeading: i.length === 0 ? "title" : "co_dropdown",
		primary: s > 0 ? {
			label: e.unlink ? "Move" : "Plug in",
			disabled: Qc(e)
		} : null,
		unplugBusy: e.saving
	};
}, el = Je, tl = "Creates the Appliances now; adds the plug-ins to the batch, which take effect on Commit", nl = (e, t, n, r, i) => {
	let a = t.ticked.has(e.coSocketId), o = a && !t.saving, s = Vr(e, t.edits), c = Wr(s);
	return x`
      <tr class="${n?.blocking ? "from-names-blocked" : ""} ${n ? "from-names-has-note" : ""}">
        ${r ? x`<td class="from-names-integration" rowspan=${r.span}>
              <span class=${A("emphasis")}>${Hr(e)}</span>
            </td>` : ""}
        <td>
          <label class="choice-row">
            <input
              type="checkbox"
              aria-label="Create Appliance"
              .checked=${a}
              ?disabled=${t.saving}
              @change=${() => i.toggleRow(e.coSocketId)}
            />
          </label>
        </td>
        <td class="from-names-col-name">
          <input
            type="text"
            class="from-names-name"
            data-id=${e.coSocketId}
            aria-label="Appliance name"
            .value=${s}
            ?readonly=${!o}
            tabindex=${o ? 0 : -1}
            @input=${(t) => i.editName(e.coSocketId, t.target.value)}
          />
          ${c === null ? "" : x`<p class="from-names-slug ${k("dialog-metadata")}">${c}</p>`}
        </td>
        <td class="from-names-ha-name ${k("dialog-field-note")}">${Ur(e)}</td>
      </tr>
      ${n ? x`<tr class="from-names-note-row ${n.blocking ? "from-names-blocked" : ""}">
            <td></td>
            <td colspan="2">
              <p class="from-names-note ${k("dialog-field-note")} ${n.blocking ? `from-names-error ${A("error-text")}` : ""}">${n.blocking ? x`<svg class="from-names-error-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${el}"></path></svg>` : ""}<span>${n.text}</span></p>
            </td>
          </tr>` : ""}
    `;
}, rl = (e, t, n, r) => {
	if (!e) return x`<dialog class="from-names-dialog ${M("modal-dialog-box")}" @close=${() => t.close()}></dialog>`;
	let i = qr(e.rows, e.existing, e.ticked, e.edits), a = Jr(i), o = Yr(i, "duplicate"), s = Yr(i, "blank"), c = Zr(e.rows, e.ticked, e.edits).length, l = Kr(e.rows, e.ticked, e.edits, e.filter), u = Qr(l);
	return x`
      <dialog
        class="from-names-dialog ${M("modal-dialog-box")}"
        @close=${() => t.close()}
        @cancel=${(e) => t.cancel(e)}
      >
        <div class="dialog-body">
          ${j("Appliances from Socket names", r)}
          ${e.loading ? x`<p class=${A("supporting-text")}>Loading the Socket names…</p>` : e.loadError ? x`<p class="error ${A("error-text")}">${e.loadError}</p>` : e.rows.length === 0 ? x`<p class=${A("supporting-text")}>No empty Socket has a name of its own in Home Assistant to make an Appliance from.</p>` : x`
                <div class="from-names-toolbar">
                  ${n.renderDialogFilter(e.filter, e.saving, (e) => t.setFilter(e))}
                  <button
                    class="plain-btn"
                    ?disabled=${e.saving}
                    @click=${() => t.setTicks(Xr(l, e.existing, e.edits))}
                  >
                    Tick all
                  </button>
                  <button class="plain-btn" ?disabled=${e.saving} @click=${() => t.setTicks(/* @__PURE__ */ new Set())}>
                    Untick all
                  </button>
                  <span class="from-names-counts ${k("dialog-field-note")}">
                    ${c} of ${e.rows.length} ticked${l.length < e.rows.length ? x` · ${l.length} shown` : ""}${o > 0 ? x` · <span class="from-names-error-count ${A("error-text")}">${o} duplicate${o === 1 ? "" : "s"}</span>` : ""}${s > 0 ? x` · <span class="from-names-error-count ${A("error-text")}">${s} need${s === 1 ? "s" : ""} a name</span>` : ""}
                  </span>
                </div>
                <div class="from-names-scroll">
                  <table class="from-names-table">
                    <thead>
                      <tr>
                        <th class=${k("column-heading")}>Integration</th>
                        <th class=${k("column-heading")}></th>
                        <th class="from-names-col-name ${k("column-heading")}">Create Appliance <br /><span class="from-names-th-sub ${k("dialog-field-note")}">(based on HA Entity Name)</span></th>
                        <th class=${k("column-heading")}>HA Entity Name <br /><span class="from-names-th-sub ${k("dialog-field-note")}">(from Smart Socket integration)</span></th>
                      </tr>
                    </thead>
                    <tbody>
                      ${u.map((n) => {
		let r = n.rows.length + n.rows.filter((e) => i.has(e.coSocketId)).length;
		return n.rows.map((a, o) => nl(a, e, i.get(a.coSocketId) ?? null, o === 0 ? {
			group: n,
			span: r
		} : null, t));
	})}
                    </tbody>
                  </table>
                  ${l.length === 0 ? x`<p class=${A("supporting-text")}>${tr}</p>` : ""}
                </div>
              `}
          ${e.failures.map((e) => x`<p class="error ${A("error-text")}">${e.label}: ${e.message}</p>`)}
        </div>
        <div class="dialog-actions">
          <button ?disabled=${e.saving} @click=${() => t.close()}>Cancel</button>
          ${n.renderStagingButton({
		label: `Apply ${c}`,
		tip: tl,
		className: "go",
		disabled: e.saving || e.loading ? ls : c === 0 ? ps : a > 0 && ms,
		onClick: () => t.apply()
	})}
        </div>
      </dialog>
    `;
};
//#endregion
//#region src/outlet-binder-panel/settings-view.ts
function il(e, t, n) {
	return x`
    <dialog class="settings-dialog ${M("modal-dialog-box")}" @close=${() => t()}>
      <div class="dialog-body">
        ${j("Settings", n)}
        ${e}
      </div>
      <div class="dialog-actions">
        <button @click=${() => t()}>Close</button>
      </div>
    </dialog>
  `;
}
//#endregion
//#region src/outlet-binder-panel/ha-items-state.ts
var al = (e) => e.entity_id.split(".")[0] ?? "", ol = (e) => {
	let t = e.find((e) => e.on_off) ?? null, n = /* @__PURE__ */ new Map();
	for (let r of e) {
		if (r === t) continue;
		let e = al(r), i = n.get(e);
		i === void 0 ? n.set(e, [r]) : i.push(r);
	}
	return {
		onOff: t,
		groups: Array.from(n, ([e, t]) => ({
			label: e.replaceAll("_", " "),
			items: t
		}))
	};
};
//#endregion
//#region src/outlet-binder-panel/ha-items-view.ts
function sl(e, t, n) {
	return x`
    <dialog
      class="ha-items-dialog ${M("modal-dialog-box")}"
      @close=${() => t()}
    >
      ${e === null ? S : x`<div class="ha-items-head">
              ${j(x`<span class=${A("ob-element-name")}>Entities:</span>
                  ${e.name}`, n)}
              <p class="ha-items-prompt ${A("ob-element-name")}">
                Open in Home Assistant:
              </p>
            </div>
            <div class="ha-items-scroll">
              ${e.layout.onOff === null ? S : e.renderItem(e.layout.onOff)}
            ${e.layout.groups.map((t) => x`<div class="ha-items-group">
                <p
                  class="ha-items-group-heading ${A("supporting-text", "italic-text")}"
                >
                  ${t.label}
                </p>
                ${t.items.map(e.renderItem)}
              </div>`)}
          </div>`}
      <div class="dialog-actions">
        <button autofocus @click=${() => t()}>Close</button>
      </div>
    </dialog>
  `;
}
//#endregion
//#region src/outlet-binder-panel/discovered-view.ts
function cl(e, t, n, r) {
	return x`
    <dialog class="discovered-dialog ${M("modal-dialog-box")}" @close=${() => t()}>
      ${e ? x`
            <div class="dialog-body">
              ${j(e.heading, r)}
              ${e.entries.map((e) => x`
                  <p class=${A("supporting-text")}><span class=${A("emphasis")}>${n.renderMention(e.title)}</span></p>
                  ${n.renderAttrList(e.fields)}
                `)}
            </div>
            <div class="dialog-actions">
              <button @click=${() => t()}>Close</button>
            </div>
          ` : ""}
    </dialog>
  `;
}
//#endregion
//#region src/outlet-binder-panel/from-names-state.ts
var ll = () => ({
	loading: !0,
	loadError: null,
	names: {},
	rows: [],
	existing: /* @__PURE__ */ new Map(),
	ticked: /* @__PURE__ */ new Set(),
	edits: {},
	filter: "",
	saving: !1,
	error: null,
	failures: []
}), ul = (e, t, n) => {
	if (!e) return null;
	let { rows: r, existing: i } = zr(e, t);
	return {
		loading: !1,
		loadError: null,
		names: t,
		rows: r,
		existing: i,
		ticked: Br(),
		edits: n,
		filter: "",
		saving: !1,
		error: null,
		failures: []
	};
}, dl = (e, t) => ({
	...e,
	loading: !1,
	loadError: t
}), fl = (e, t) => ({
	...e,
	ticked: t
}), pl = (e, t) => ({
	...e,
	filter: t
}), ml = (e, t, n) => ({
	...e,
	edits: {
		...e.edits,
		[t]: n
	}
}), hl = (e, t) => {
	let n = new Set(e), r = !n.has(t);
	return r ? n.add(t) : n.delete(t), {
		ticked: n,
		ticking: r
	};
}, gl = (e) => ({
	...e,
	saving: !0,
	error: null,
	failures: []
}), _l = (e, t, n, r) => ({
	...e,
	ticked: new Set(e.rows.filter((e) => t.has(e.coSocketId)).map((e) => e.coSocketId)),
	filter: n,
	failures: r
}), vl = (e, t) => Math.max((e.get(t.co_id) ?? []).length, 1), yl = (e, t) => Math.max((e.get(t.appliance_id) ?? []).length, 1), bl = (e, t, n = /* @__PURE__ */ new Map()) => {
	switch (t.kind) {
		case "live": return vl(e, t.co);
		case "live_appliance": return yl(n, t.appliance);
		case "copy":
		case "copy_appliance": return t.sockets.length;
		case "direct": return 1;
	}
}, xl = (e, t, n = /* @__PURE__ */ new Map()) => t.rows.reduce((t, r) => t + bl(e, r, n) + +!!r.gapBefore, 0), Sl = (e) => ({
	socketTotal: e.full.socketTotal + e.partial.socketTotal + e.orphan.socketTotal,
	socketInUse: e.full.socketInUse + e.partial.socketInUse + e.orphan.socketInUse
}), Cl = (e, t, n, r) => e.filtering ? !e.blocks.has(r) : t.has(n), wl = (e, t, n) => {
	let r = [], i = !1;
	for (let a of e) {
		let e = t[a];
		if (e.length === 0) continue;
		let o = !n.filtering || e.some((e, t) => n.blocks.has(So(a, t)));
		r.push({
			section: a,
			blocks: e,
			headed: o,
			spacerBefore: o && i
		}), o && (i = !0);
	}
	return r;
}, Tl = () => {
	let e = 0;
	return () => {
		let t = e % 2 == 1;
		return e += 1, t ? "row-shade" : "";
	};
}, El = (e) => e.cursor_seq > 0, Dl = (e) => e.cursor_seq < e.entry_count, Ol = (e, t) => `${e} ${t}${e === 1 ? "" : "s"}`, kl = {
	create_plugged_into: {
		verb: "Plug",
		ids: [["appliance", "appliance_id"], ["co_socket", "co_socket_id"]]
	},
	unplug_plugged_into: {
		verb: "Unplug",
		ids: [["appliance", "appliance_id"]]
	},
	assign_co_to_uo: {
		verb: "Assign",
		ids: [["co", "co_id"], ["uo", "uo_id"]]
	},
	assign_appliance_to_uo: {
		verb: "Assign",
		ids: [["appliance", "appliance_id"], ["uo", "uo_id"]]
	},
	unassign_appliance_from_uo: {
		verb: "Unassign",
		ids: [["appliance", "appliance_id"]]
	},
	unassign_co_from_uo: {
		verb: "Unassign",
		ids: [["co", "co_id"]]
	},
	assign_co_to_co_socket: {
		verb: "Plug",
		ids: [["co", "co_id"], ["co_socket", "co_socket_id"]]
	},
	unassign_co_from_co_socket: {
		verb: "Unassign",
		ids: [["co", "co_id"]]
	},
	assign_appliance_to_appliance_socket: {
		verb: "Plug",
		ids: [["appliance", "appliance_id"], ["appliance_socket", "appliance_socket_id"]]
	},
	unassign_appliance_from_appliance_socket: {
		verb: "Unplug",
		ids: [["appliance", "appliance_id"]]
	},
	assign_co_to_appliance_socket: {
		verb: "Plug",
		ids: [["co", "co_id"], ["appliance_socket", "appliance_socket_id"]]
	},
	unassign_co_from_appliance_socket: {
		verb: "Unassign",
		ids: [["co", "co_id"]]
	}
}, Al = (e) => Object.hasOwn(kl, e), jl = (e) => {
	let t = Al(e.command) ? kl[e.command] : void 0;
	return {
		command: e.command,
		verb: t?.verb ?? e.command,
		ids: (t?.ids ?? []).map(([t, n]) => ({
			role: t,
			id: e.payload[n]
		}))
	};
}, Ml = (e) => {
	let t = [];
	for (let n of e) {
		let e = jl(n), r = t.at(-1);
		r && r.group_seq === n.group_seq ? r.entries.push(e) : t.push({
			group_seq: n.group_seq,
			entries: [e]
		});
	}
	return t.map(({ entries: e }) => ({ entries: e }));
}, Nl = (e) => Ml(e.commit_entries), Pl = (e) => Ml(e.flush_entries), Fl = (e) => Ml(e.commit_entries).reverse(), Il = (e) => Ml(e.flush_entries.slice(e.commit_entries.length)), Ll = (e) => {
	let t = El(e), n = Dl(e), r = e.entry_count > 0, i = e.failed_entry !== null, a = e.undo_group_count, o = e.redo_group_count, s = e.undo_group_count + e.redo_group_count;
	return {
		undo: {
			disabled: !t,
			count: a,
			title: t ? `Undo the last staged change (${a} pending)` : "Nothing to undo"
		},
		redo: {
			disabled: !n,
			count: o,
			title: n ? `Redo the next staged change (${o} pending)` : "Nothing to redo"
		},
		commit: {
			disabled: !t || i,
			count: a,
			title: i ? "Undo past the failed change, or flush, before committing" : t ? `Apply the staged changes (${a} pending)` : "Nothing to commit"
		},
		flush: {
			disabled: !r,
			count: s,
			title: r ? `Discard every staged change (${s} pending)` : "Nothing staged"
		}
	};
}, Rl = (e, t, n) => {
	if (t === null) return;
	let r = e.get(t) ?? [];
	r.push(n), e.set(t, r);
}, zl = (e) => {
	let t = _r(e);
	return t.kind === "nowhere" ? null : t;
}, Bl = (e, t) => e === null || t === null ? e === t : e.kind === t.kind && e.id === t.id, Vl = (e, t, n) => {
	t !== null && Rl(t.kind === "uo" ? e.uo : t.kind === "appliance_socket" ? e.applianceSocket : e.coSocket, t.id, n);
}, Hl = (e, t) => {
	let n = {
		appliance: /* @__PURE__ */ new Map(),
		co: /* @__PURE__ */ new Map(),
		coSocket: /* @__PURE__ */ new Map(),
		applianceSocket: /* @__PURE__ */ new Map(),
		uo: /* @__PURE__ */ new Map()
	};
	if (t === null) return n;
	for (let r of e.appliances) {
		let e = t.appliances[r.appliance_id];
		if (e === void 0) continue;
		let i = zl(e), a = zl(r);
		if (Bl(i, a)) continue;
		let o = {
			kind: "appliance",
			subjectId: r.appliance_id,
			from: i,
			to: a
		};
		Rl(n.appliance, r.appliance_id, o), Vl(n, o.from, o), Vl(n, o.to, o);
	}
	for (let r of e.cos) {
		let e = t.cos[r.co_id];
		if (e === void 0) continue;
		let i = zl(e), a = zl(r);
		if (Bl(i, a)) continue;
		let o = {
			kind: "co",
			subjectId: r.co_id,
			from: i,
			to: a
		};
		Rl(n.co, r.co_id, o), Vl(n, o.from, o), Vl(n, o.to, o);
	}
	return n;
}, Ul = (e, t, n, r = "co_socket") => t ? (r === "appliance_socket" ? n.applianceSocket : n.coSocket).get(e)?.find((t) => t.from?.kind === r && t.from.id === e) ?? null : null, Wl = (e, t, n) => t === null ? `Plug ${e} into ${N(n)}` : n === null ? `Unplug ${e} from ${t}` : `Move ${e} from ${t} to ${n}`;
//#endregion
//#region \0@oxc-project+runtime@0.147.0/helpers/esm/decorate.js
function X(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}
//#endregion
//#region src/outlet-binder-panel/panel.ts
var Gl = {
	busy: ls,
	choose_move: ds,
	choose_plug_in: us
}, Z = `unbound ${A("small-text", "disabled-text")}`, Kl = dt, ql = Tt, Jl = ct, Yl = ft, Xl = Ct, Zl = Ye, Ql = st, $l = Dt, eu = Xe, tu = Ze, nu = rt, ru = it, iu = et, au = pt, ou = At, su = kt, cu = At, lu = Ot, uu = jt, du = "Adds this change to the batch; it takes effect on Commit", fu = {
	tools: Et,
	appliance: Kl,
	filter: nu,
	export: nt,
	add: ut,
	manage: Mt,
	appliance_type: wt
}, pu = 6, mu = (e) => x`<tr class="section-spacer"><td colspan="${e}"></td></tr>`, hu = (e) => x`<tbody class="${e ? "collapsed" : ""}" ?inert=${e}>
    ${mu(pu)}
  </tbody>`, gu = [
	"full",
	"partial",
	"orphan"
], _u = (e) => {
	let t = getComputedStyle(e);
	if (t.boxSizing === "border-box") return {
		height: 0,
		width: 0
	};
	let n = (e) => Number.parseFloat(e) || 0;
	return {
		height: n(t.paddingTop) + n(t.paddingBottom) + n(t.borderTopWidth) + n(t.borderBottomWidth),
		width: n(t.paddingLeft) + n(t.paddingRight) + n(t.borderLeftWidth) + n(t.borderRightWidth)
	};
}, vu = "none", yu = (e) => Wi(e) ? e : null, Q = (e, t) => {
	let n = document.createElement("div");
	return n.className = e, n.textContent = t, n;
}, bu = (e, t) => {
	let n = document.createElementNS("http://www.w3.org/2000/svg", "svg");
	n.setAttribute("class", e), n.setAttribute("viewBox", "0 0 24 24"), n.setAttribute("aria-hidden", "true");
	let r = document.createElementNS("http://www.w3.org/2000/svg", "path");
	return r.setAttribute("d", t), n.appendChild(r), n;
}, xu = {
	dirty: "Save or cancel your changes first",
	saving: "Wait for the save to finish first"
}, Su = (e) => {
	switch (e.kind) {
		case "uo": return e.entity.name;
		case "co": return e.entity.alias;
		case "appliance": return e.entity.name;
	}
}, Cu = {
	_editing: "edit-dialog",
	_editingSocket: "socket-edit-dialog"
}, wu = {
	own: "Unsaved changes",
	under: "Unsaved changes in the Smart Device dialog"
}, $ = class extends Be {
	constructor(...e) {
		super(...e), this._state = null, this._editSession = null, this._debugMode = !1, this._build = null, this._schemaVersion = null, this._error = null, this._loading = !1, this._socketRegion = "uk", this._haItems = {}, this._mode = "batch", this._themeOverride = ra(), this._collapsedSections = ga(), this._collapsedCardBandGroups = Sa(), this._layoutTier = "wide", this._activeTab = Ta(), this._editing = null, this._editingSocket = null, this._linking = null, this._linkRoomFilter = null, this._linkCoFilter = Ms, this._heldDialogs = /* @__PURE__ */ new Set(), this._dialogMin = /* @__PURE__ */ new WeakMap(), this._creating = null, this._deleting = null, this._flushConfirm = null, this._commitConfirm = null, this._settingsOpen = !1, this._aboutOpen = !1, this._creatingApplianceType = null, this._manageApplianceTypesOpen = !1, this._menuOpen = !1, this._mainFilter = "", this._filterOpen = !1, this._filterPos = null, this._filterDrag = null, this._fromNames = null, this._exporting = null, this._wallBatch = null, this._discovered = null, this._haItemsApplianceId = null, this._areas = Ao(null, null), this._areasSource = null, this._fetched = !1, this._tipShown = !1, this._tipSeq = 0, this._tipHost = null, this._tipTimer = null, this._pointerPos = null, this._lastPointerType = null, this._lastInput = null, this._onWindowResize = () => {
			this._hideTip(), this._keepMainFilterOnScreen();
		}, this._onDocumentClick = (e) => {
			e.composedPath().some((e) => e instanceof Element && e.classList.contains("menu-wrap")) || this._closeMenu();
		}, this._resizeObserver = null, this._dialogObserver = null, this._newCoIds = /* @__PURE__ */ new Set(), this._helpersCache = null, this._renderHaItem = (e) => {
			let t = e.vendor?.toUpperCase();
			return x`<button
      class="ha-item ${Cn()}"
      aria-label=${`Open ${e.name}${t === void 0 ? "" : ` [${t}]`} in Home Assistant`}
      @click=${() => {
				let t = Yn(e.entity_id, this._topLocation());
				this._closeHaItems(), this._openInHomeAssistant(t);
			}}
    >
      <span class=${e.on_off ? A("emphasis") : ""}
        >${e.name}${e.vendor === null ? "" : x` <span class=${A("supporting-text")}
                >[${t}]</span
              >`}</span
      >${this._renderHaLogo()}
    </button>`;
		};
	}
	static {
		this.styles = [En, Tn];
	}
	firstUpdated() {
		let e = this.renderRoot, t = (t, n, r = !1) => e.addEventListener(t, n, r);
		t("pointerover", (e) => this._tipEvent("pointerover", e)), t("pointerout", (e) => this._tipEvent("pointerout", e)), t("focusin", (e) => this._tipEvent("focusin", e)), t("focusout", (e) => this._tipEvent("focusout", e)), t("click", (e) => this._tipEvent("click", e)), t("pointermove", (e) => this._trackPointer(e)), t("pointerdown", (e) => {
			this._lastPointerType = e.pointerType, this._lastInput = "pointer";
		}), t("keydown", (e) => {
			this._lastInput = "keyboard", e.key === "Escape" && (this._tipEvent("escape", e), this._menuOpen && (this._closeMenu(), this._menuBtnEl?.focus()));
		}), t("scroll", () => this._hideTip(), !0);
	}
	connectedCallback() {
		super.connectedCallback(), window.addEventListener("resize", this._onWindowResize), this._dialogObserver = new ResizeObserver((e) => {
			for (let t of e) t.target instanceof HTMLDialogElement && this._holdDialogSize(t.target);
		}), this._resizeObserver = new ResizeObserver((e) => {
			let t = e[0]?.contentRect.width;
			if (t === void 0) return;
			let n = Tr(t);
			n !== this._layoutTier && (this._layoutTier = n);
		}), this._resizeObserver.observe(this);
	}
	disconnectedCallback() {
		window.removeEventListener("resize", this._onWindowResize), document.removeEventListener("click", this._onDocumentClick), this._resizeObserver?.disconnect(), this._resizeObserver = null, this._dialogObserver?.disconnect(), this._dialogObserver = null, this._heldDialogs.clear(), this._hideTip(), super.disconnectedCallback();
	}
	_trackPointer(e) {
		e.pointerType !== "touch" && (this._pointerPos = {
			left: e.clientX,
			top: e.clientY
		});
	}
	_tipEvent(e, t) {
		e === "pointerover" && this._trackPointer(t);
		let n = e === "escape" ? null : t.target?.closest("[data-tip]") ?? null;
		switch (zi({
			event: e,
			host: n ? n.getAttribute("data-tip") : null,
			pointerType: this._lastPointerType,
			lastInput: this._lastInput
		})) {
			case "ignore": return;
			case "hide":
				this._hideTip();
				return;
			case "show":
				n && this._showTip(n);
				return;
			case "toggle":
				n && (this._tipHost === n ? this._hideTip() : this._showTip(n));
				return;
			case "showDelayed":
				n && (this._hideTip(), this._tipTimer = setTimeout(() => {
					this._tipTimer = null, this._showTip(n, this._pointerPos);
				}, 300));
				return;
		}
	}
	_showTip(e, t = null) {
		let n = this._popoverEl, r = e.getAttribute("aria-describedby"), i = r ? this.renderRoot.querySelector(`#${r}`) : null, a = i?.textContent;
		if (!n || !i || !a) return;
		this._hideTip(), this._fillPopover(n, i, a), n.showPopover(), this._tipShown = !0;
		let { left: o, top: s } = Ri(e.getBoundingClientRect(), n.getBoundingClientRect(), {
			width: window.innerWidth,
			height: window.innerHeight
		}, t);
		n.style.left = `${o}px`, n.style.top = `${s}px`, this._tipHost = e;
	}
	_fillPopover(e, t, n) {
		let r = t.getAttribute("data-hover");
		if (r !== null) {
			this._fillHoverPopover(e, $i(n, yu(r), t.getAttribute("data-blocked") === "true"));
			return;
		}
		let { title: i, body: a } = Vi(n), o = [];
		if (i !== "" && o.push(Q(`tip-title ${k("hover-title")}`, i)), a !== "") {
			let e = Hi(a), t = document.createElement("div");
			t.className = "tip-body", t.style.setProperty("--tip-marker", `${Math.max(0, ...e.map((e) => e.marker.length))}ch`);
			for (let n of e) {
				let e = document.createElement("div");
				e.className = `tip-line ${n.kind}`, n.kind !== "plain" && e.appendChild(Q(`tip-marker ${k("hover-data")}`, n.marker)), e.appendChild(Q(`tip-text-cell ${k("hover-data")}`, n.text)), t.appendChild(e);
			}
			o.push(t);
		}
		e.replaceChildren(...o);
	}
	_fillHoverPopover(e, t) {
		let n = Q(`tip-title ${k("hover-title")}`, "");
		t.icon !== null && n.appendChild(bu("tip-icon", this._hoverIconPath(t.icon))), n.appendChild(document.createTextNode(t.title));
		let r = [n];
		if (t.action !== "") {
			let e = Q(`${t.blocked ? "tip-action blocked" : "tip-action"} ${k("hover-action")}`, "");
			t.blocked && e.appendChild(bu("tip-no-entry", Jl)), e.appendChild(document.createTextNode(t.action)), t.blocked && e.appendChild(bu("tip-no-entry end", Jl)), r.push(e);
		}
		if (t.attrs.length > 0) {
			let e = Q("tip-attrs", "");
			for (let n of t.attrs) {
				e.append(Q(`tip-attr-label ${k("hover-prompt")}`, n.label === "" ? "" : `${n.label}:`), Q(`tip-attr-value ${k("hover-data")}`, n.value));
				for (let t of n.items ?? []) e.appendChild(Q(`tip-attr-item ${k("hover-data")}`, `- ${t}`));
			}
			r.push(e);
		}
		e.replaceChildren(...r);
	}
	_hoverIconPath(e) {
		switch (e) {
			case "appliance": return Kl;
			case "co": return ql;
			case "uo": return Do[this._socketRegion];
		}
	}
	_hideTip() {
		this._tipTimer !== null && (clearTimeout(this._tipTimer), this._tipTimer = null), this._tipShown && this._popoverEl?.hidePopover(), this._tipShown = !1, this._tipHost = null;
	}
	willUpdate(e) {
		e.has("hass") && this._refreshAreas(), e.has("hass") && this.hass && !this._fetched && (this._fetched = !0, this._loading = !0, this.hass.callWS({ type: "outlet_binder/discover_cos" }).catch((e) => {
			console.warn("outlet_binder/discover_cos failed", e);
		}).then((e) => this.hass.callWS({ type: "outlet_binder/get_state" }).then((t) => ({
			created: e?.created ?? [],
			state: t
		}))).then(({ created: e, state: t }) => {
			let { newIds: n, nextSeen: r } = sa(t.cos, aa(), Date.now());
			oa(r), this._newCoIds = n, this._state = t, this._editSession = t.edit_session, this._debugMode = t.debug_mode, this._build = t.build, this._schemaVersion = t.schema_version, this._socketRegion = t.socket_region, this._haItems = t.ha_items, this._mode = t.mode, this._discovered = io(e, t, this._registries()) ? e : null, this._error = null;
		}).catch((e) => {
			this._error = Qn("Failed to load state", e);
		}).finally(() => {
			this._loading = !1;
		}));
	}
	updated() {
		this._tipHost && !this._tipHost.isConnected && this._hideTip(), R(this._dialogEl, this._editing !== null), R(this._socketDialogEl, this._editingSocket !== null), R(this._linkDialogEl, this._linking !== null), R(this._createDialogEl, this._creating !== null), R(this._deleteDialogEl, this._deleting !== null), R(this._flushDialogEl, this._flushConfirm !== null), R(this._commitDialogEl, this._commitConfirm !== null), R(this._settingsDialogEl, this._settingsOpen), R(this._aboutDialogEl, this._aboutOpen), R(this._createApplianceTypeDialogEl, this._creatingApplianceType !== null), R(this._manageApplianceTypesDialogEl, this._manageApplianceTypesOpen), R(this._haItemsDialogEl, this._haItemsOpen()), R(this._fromNamesDialogEl, this._fromNames !== null), R(this._exportDialogEl, this._exporting !== null), R(this._wallBatchDialogEl, this._wallBatch !== null), R(this._discoveredDialogEl, this._discovered !== null), this._holdDialogSizes(), this._themeOverride === "system" ? this.removeAttribute("data-theme") : this.setAttribute("data-theme", this._themeOverride);
	}
	_holdDialogSizes() {
		for (let e of Array.from(this._heldDialogs)) (!e.open || !e.isConnected) && this._releaseDialog(e);
		for (let e of Array.from(this.shadowRoot?.querySelectorAll("dialog") ?? [])) !e.open || this._heldDialogs.has(e) || (this._heldDialogs.add(e), this._dialogObserver?.observe(e));
	}
	_releaseDialog(e) {
		this._dialogObserver?.unobserve(e), this._heldDialogs.delete(e), e.style.minHeight = "", e.style.minWidth = "", this._dialogMin.delete(e);
	}
	_holdDialogSize(e) {
		if (!e.open) return;
		let { height: t, width: n } = e.getBoundingClientRect(), r = this._dialogMin.get(e) ?? {
			height: 0,
			width: 0
		};
		if (t <= r.height + 1 && n <= r.width + 1) return;
		let i = {
			height: Math.max(t, r.height),
			width: Math.max(n, r.width)
		};
		this._dialogMin.set(e, i);
		let a = _u(e);
		e.style.minHeight = `min(${i.height - a.height}px, calc(100vh - 6em))`, e.style.minWidth = `min(${i.width - a.width}px, calc(100vw - 6em))`;
	}
	async _refresh() {
		if (this.hass) try {
			let e = await this.hass.callWS({ type: "outlet_binder/get_state" }), { newIds: t, nextSeen: n } = sa(e.cos, aa(), Date.now());
			oa(n), this._newCoIds = t, this._state = e, this._editSession = e.edit_session, this._debugMode = e.debug_mode, this._build = e.build, this._schemaVersion = e.schema_version, this._socketRegion = e.socket_region, this._haItems = e.ha_items, this._mode = e.mode, this._error = null;
		} catch (e) {
			this._error = Qn("Failed to refresh after save", e);
		}
	}
	_openEdit(e) {
		if (!this._state) return;
		let t = H(this._state);
		switch (e.kind) {
			case "uo":
				this._editing = $r("uo", e.entity.uo_id, Di(e.entity));
				return;
			case "appliance": {
				let n = B(e.entity), r = n.kind === "co_socket" ? n.id : null;
				this._editing = $r("appliance", e.entity.appliance_id, ji(e.entity, t, r === null ? null : void 0)), r !== null && this._loadApplianceHaName(e.entity.appliance_id, r);
				return;
			}
			case "co":
				this._editing = $r("co", e.entity.co_id, Pi(e.entity, t, this._areas.names));
				return;
		}
	}
	_openSocketEdit(e) {
		this._state && (this._editingSocket = $r("co_socket", e.co_socket_id, Fi(e, H(this._state))));
	}
	async _followLink(e) {
		this._hideTip(), this._linking = null, this._editingSocket = null, this._editing = null, this._discovered = null, await this.updateComplete;
		let t = this._helpers();
		if (!t) return;
		let n = e.kind === "uo" ? ri(t, e.entity.uo_id) : e.kind === "co" ? ii(t, e.entity.co_id) : W(t, e.entity.appliance_id);
		n && this._openEdit(n);
	}
	_closeEdit(e) {
		this[e] = null, e === "_editing" && (this._haItemsApplianceId = null);
	}
	_haItemsOpen() {
		return this._haItemsApplianceId !== null || this._editing?.kind === "appliance" && this._editing.haItemsOpen;
	}
	_openHaItems(e) {
		this._haItemsApplianceId = e, this._editing?.kind === "appliance" && this._editing.id === e && !this._editing.haItemsOpen && (this._editing = {
			...this._editing,
			haItemsOpen: !0
		});
	}
	_closeHaItems() {
		this._haItemsApplianceId = null, this._editing && this._editing.haItemsOpen && (this._editing = {
			...this._editing,
			haItemsOpen: !1
		});
	}
	_updateDraftField(e, t, n) {
		let r = this[e];
		r && (this[e] = {
			...r,
			draft: Ei(r.kind, r.draft, t, n, this._state?.appliance_types ?? [])
		});
	}
	_isEditValid(e) {
		return pi(e);
	}
	async _saveEdit(e) {
		let t = this[e];
		if (!t || !this.hass) return;
		let n = mi(t);
		this[e] = {
			...t,
			saving: !0,
			error: null
		};
		try {
			await this.hass.callWS(n), this._closeEdit(e), await this._refresh();
		} catch (t) {
			this[e] = ni(this[e], t);
		}
	}
	_openDeleteConfirm(e) {
		let t, n, r;
		switch (e.kind) {
			case "uo":
				t = "uo", n = e.entity.uo_id, r = `Delete ${K.uo} "${e.entity.name}"?`;
				break;
			case "appliance":
				t = "appliance", n = e.entity.appliance_id, r = `Delete ${K.appliance} "${e.entity.name}"?`;
				break;
			case "co":
				t = "co", n = e.entity.co_id, r = `Reset "${e.entity.alias}" to its newly-discovered defaults? All edits to this Smart Device and its Sockets will be lost, and it will reappear on the next panel load.`;
				break;
			case "co_socket": return;
		}
		this._deleting = {
			kind: t,
			id: n,
			message: r,
			saving: !1,
			error: null
		};
	}
	_closeDeleteConfirm() {
		this._deleting = null;
	}
	async _confirmDelete() {
		let e = this._deleting;
		if (!e || !this.hass) return;
		let t = _i[e.kind];
		this._deleting = {
			...e,
			saving: !0,
			error: null
		};
		try {
			await this.hass.callWS({
				type: t.wsType,
				[t.idField]: e.id
			}), this._closeDeleteConfirm(), await this._refresh();
		} catch (e) {
			this._deleting = ni(this._deleting, e);
		}
	}
	_openSettings() {
		this._settingsOpen = !0;
	}
	_openAbout() {
		this._aboutOpen = !0;
	}
	_toggleMenu() {
		this._menuOpen ? this._closeMenu() : this._openMenu();
	}
	_openMenu() {
		this._menuOpen = !0, document.addEventListener("click", this._onDocumentClick);
	}
	_closeMenu() {
		this._menuOpen = !1, document.removeEventListener("click", this._onDocumentClick);
	}
	_chooseMenuAction(e) {
		switch (this._closeMenu(), e) {
			case "show_filter":
				this._showMainFilter();
				return;
			case "create_appliance":
				this._openCreate("appliance");
				return;
			case "create_uo":
				this._openCreate("uo");
				return;
			case "create_appliance_type":
				this._creatingApplianceType = Hn();
				return;
			case "manage_appliance_types":
				this._manageApplianceTypesOpen = !0;
				return;
			case "create_appliances_from_socket_names":
				this._openFromNames();
				return;
			case "assign_uos_to_smart_devices":
				this._openWallBatch();
				return;
			case "export_state":
				this._exporting = Ft();
				return;
			default: throw Error(`Unhandled menu action: ${String(e)}`);
		}
	}
	async _loadApplianceHaName(e, t) {
		let n = null;
		try {
			n = (await this.hass?.callWS({ type: "outlet_binder/get_socket_ha_names" }))?.[t]?.friendly_name ?? null;
		} catch (e) {
			console.warn("outlet_binder/get_socket_ha_names failed", e);
		}
		let r = this._editing;
		!r || r.kind !== "appliance" || r.id !== e || (this._editing = {
			...r,
			readonlyFields: r.readonlyFields.map((e) => e[0] === "Socket's HA name" ? ki(n) : e)
		});
	}
	_closeSettings() {
		this._settingsOpen = !1;
	}
	_closeAbout() {
		this._aboutOpen = !1;
	}
	async _openFromNames() {
		if (!this.hass) return;
		let e = ll();
		this._fromNames = e;
		try {
			await this._refresh();
			let t = await this.hass.callWS({ type: "outlet_binder/get_socket_ha_names" });
			if (this._fromNames !== e) return;
			this._fromNames = ul(this._state, t, {}) ?? dl(e, "Couldn't read the Socket names");
		} catch (t) {
			if (this._fromNames !== e) return;
			this._fromNames = dl(e, Qn("Couldn't read the Socket names", t));
		}
	}
	_closeExport() {
		this._exporting = null;
	}
	_updateExport(e) {
		this._exporting = It(this._exporting, e);
	}
	async _runExport() {
		let e = this._exporting;
		if (!(!e || e.saving || !this.hass)) {
			this._exporting = {
				...e,
				saving: !0,
				error: null
			};
			try {
				let t = await this.hass.callWS(Lt(e));
				if (!this._exporting) return;
				zt(t, e.format), this._closeExport();
			} catch (e) {
				this._updateExport({
					saving: !1,
					error: Qn("Couldn't export the state", e)
				});
			}
		}
	}
	_closeFromNames() {
		this._fromNames = null;
	}
	_setFromNamesTicks(e) {
		this._fromNames &&= fl(this._fromNames, e);
	}
	_setFromNamesFilter(e) {
		this._fromNames &&= pl(this._fromNames, e);
	}
	_editFromNamesName(e, t) {
		this._fromNames &&= ml(this._fromNames, e, t);
	}
	_toggleFromNamesRow(e) {
		if (!this._fromNames) return;
		let { ticked: t, ticking: n } = hl(this._fromNames.ticked, e);
		this._setFromNamesTicks(t), n && this.updateComplete.then(() => {
			let t = this.shadowRoot?.querySelector(`input.from-names-name[data-id="${e}"]`);
			t?.focus(), t?.select();
		});
	}
	async _applyFromNames() {
		let e = this._fromNames;
		if (!e || !this.hass) return;
		let t = Zr(e.rows, e.ticked, e.edits), n = qr(e.rows, e.existing, e.ticked, e.edits);
		if (t.length === 0 || Jr(n) > 0) return;
		this._fromNames = gl(e);
		let r = new Set((this._state?.appliances ?? []).map((e) => e.appliance_id)), i = [], a = /* @__PURE__ */ new Set(), o = ({ row: e }, t) => {
			a.add(e.coSocketId), i.push({
				label: e.friendlyName ?? e.defaultName,
				message: I(t)
			});
		};
		for (let e of t) try {
			await this.hass.callWS({
				type: "outlet_binder/create_appliance",
				name: e.name,
				appliance_type_id: Nr
			});
		} catch (t) {
			o(e, t);
		}
		t.length > a.size && await this._refresh();
		let s = new Map((this._state?.appliances ?? []).filter((e) => !r.has(e.appliance_id)).map((e) => [e.name, e.appliance_id])), c = this.hass, l = t.flatMap((e) => {
			if (a.has(e.row.coSocketId)) return [];
			let t = s.get(e.name);
			return t === void 0 ? [{
				item: e,
				failed: /* @__PURE__ */ Error("The new Appliance was not found after creating it")
			}] : [{
				item: e,
				message: {
					type: "outlet_binder/create_plugged_into",
					appliance_id: t,
					co_socket_id: e.row.coSocketId
				}
			}];
		});
		for (let { item: e, error: t } of await Jc(l, (e) => c.callWS(e))) o(e, t);
		if (await this._refresh(), i.length === 0) {
			this._closeFromNames();
			return;
		}
		let u = ul(this._state, e.names, e.edits);
		if (!u) {
			this._closeFromNames();
			return;
		}
		this._fromNames = _l(u, a, e.filter, i);
	}
	_wallBatchRows() {
		return this._state ? No(this._state, (e) => lr(this.hass?.devices, e).area_id, this._areas.names) : [];
	}
	_openWallBatch() {
		this._wallBatch = Zo();
	}
	_closeWallBatch() {
		this._wallBatch = null;
	}
	_toggleWallBatchRow(e) {
		let t = this._wallBatch;
		t && this._setWallBatchChoice(e, $o(t, e));
	}
	_chooseWallBatch(e, t) {
		this._setWallBatchChoice(e, Ho(t));
	}
	_setWallBatchChoice(e, t) {
		let n = this._wallBatch;
		n && (this._wallBatch = Qo(n, e, t), t.kind === "new" && this.updateComplete.then(() => {
			let t = this.shadowRoot?.querySelector(`input.from-names-name[data-id="${e}"]`);
			t?.focus(), t?.select();
		}));
	}
	_setWallBatchChoices(e) {
		this._wallBatch &&= es(this._wallBatch, e);
	}
	_setWallBatchFilter(e) {
		this._wallBatch &&= ts(this._wallBatch, e);
	}
	_editWallBatchName(e, t) {
		let n = this._wallBatch;
		n && (this._wallBatch = ns(n, e, t));
	}
	async _applyWallBatch() {
		let e = this._wallBatch;
		if (!e || !this.hass || !this._state) return;
		let t = this._wallBatchRows(), n = Xo(t, e.choices, e.edits);
		if (n.assigns.length === 0 || Go(t, e.choices, e.edits).size > 0 || qo(t, e.choices, e.edits, this._state.uos).size > 0) return;
		this._wallBatch = rs(e);
		let r = [], i = /* @__PURE__ */ new Map();
		for (let e of n.creates) {
			let t = new Set((this._state?.uos ?? []).map((e) => e.uo_id));
			try {
				await this.hass.callWS({
					type: "outlet_binder/create_uo",
					name: e.name,
					ha_area_id: e.areaId
				}), await this._refresh();
				let n = (this._state?.uos ?? []).filter((e) => !t.has(e.uo_id)), [r] = n;
				if (n.length !== 1 || !r) throw Error("The new Wall Socket was not found after creating it");
				i.set(e.coId, r.uo_id);
			} catch (t) {
				r.push({
					label: e.label,
					message: I(t)
				});
			}
		}
		let a = this.hass, o = n.assigns.flatMap((e) => {
			let t = e.target.kind === "existing" ? e.target.uoId : i.get(e.coId);
			return t === void 0 ? [] : [{
				item: e.label,
				message: {
					type: "outlet_binder/assign_co_to_uo",
					co_id: e.coId,
					uo_id: t
				}
			}];
		});
		for (let { item: e, error: t } of await Jc(o, (e) => a.callWS(e))) r.push({
			label: e,
			message: I(t)
		});
		if (await this._refresh(), r.length === 0) {
			this._closeWallBatch();
			return;
		}
		this._wallBatch = is(e, r);
	}
	_openCreate(e) {
		this._creating = {
			kind: e,
			draft: { ...bi[e] },
			saving: !1,
			error: null
		};
	}
	_refreshAreas() {
		let e = this.hass?.areas, t = this.hass?.floors;
		(this._areasSource?.areas !== e || this._areasSource?.floors !== t) && (this._areasSource = {
			areas: e,
			floors: t
		}, this._areas = Ao(e, t));
	}
	_registries() {
		return {
			devices: this.hass?.devices,
			areas: this.hass?.areas,
			floors: this.hass?.floors
		};
	}
	_coDevice(e) {
		return lr(this.hass?.devices, e.co_id);
	}
	_closeCreate() {
		this._creating = null;
	}
	_updateCreateDraftField(e, t) {
		this._creating &&= {
			...this._creating,
			draft: Ei(this._creating.kind, this._creating.draft, e, t, this._state?.appliance_types ?? [])
		};
	}
	_isCreateValid(e) {
		return yi(e);
	}
	async _saveCreate() {
		let e = this._creating;
		if (!e || !this.hass) return;
		let t = vi[e.kind], n = new Set(t.requiredFields), r = (e) => e.trim() === "" ? null : e, i = { type: t.wsType };
		for (let [t, a] of Object.entries(e.draft)) i[t] = G.has(t) ? Number(a) : n.has(t) ? a : r(a);
		this._creating = {
			...e,
			saving: !0,
			error: null
		};
		try {
			await this.hass.callWS(i), this._closeCreate(), await this._refresh();
		} catch (e) {
			this._creating = ni(this._creating, e);
		}
	}
	async _saveCreateApplianceType() {
		let e = this._creatingApplianceType;
		if (!(!e || e.saving || !Un(e) || !this.hass)) {
			this._creatingApplianceType = {
				...e,
				saving: !0,
				error: null
			};
			try {
				await this.hass.callWS(Wn(e)), this._creatingApplianceType = null, await this._refresh();
			} catch (e) {
				this._creatingApplianceType = ni(this._creatingApplianceType, e);
			}
		}
	}
	_maybeNewBadge(e) {
		return this._newCoIds.has(e) ? x`<span class="new-badge ${k("new-badge-text")}">NEW</span>` : "";
	}
	_renderAttrList(e) {
		return x`
      <ul class="attr-list ${k("dialog-field-note")}">
        ${e.map(([e, t]) => x`<li>${co(e, t)}</li>`)}
      </ul>
    `;
	}
	_renderNameLink(e, t, n = "") {
		let r = this._nameHover(e), i = this._tip(r);
		return x`<button class="entity-link-primary ${Cn()}" data-tip="act" aria-describedby=${i.id} @click=${() => this._openEdit(e)}>${t}</button>${i.desc}${n}${this._renderInfoButton(`About ${t}`, Yi(r))}`;
	}
	_nameHover(e) {
		switch (e.kind) {
			case "appliance": return this._applianceNameHover(e.entity);
			case "co": return this._coNameHover(e.entity);
			case "uo": return Ia({
				name: e.entity.name,
				area: this._uoArea(e.entity),
				note: e.entity.location_note,
				socketCount: e.entity.socket_count,
				socketsInUse: e.entity.sockets_in_use
			});
		}
	}
	_renderMention(e, t, n = "") {
		let r = e.target;
		if (r === null) return n ? x`${e.text}${n}` : e.text;
		let i = this._nameHover(r);
		if (t !== null) {
			let r = this._tip({
				...i,
				action: xu[t],
				blocked: !0
			});
			return x`<span class="dialog-link held" tabindex="0" data-tip="info" aria-describedby=${r.id}>${e.text}<sup class="info-cue ${k("info-cue")}" aria-hidden="true">i</sup></span>${r.desc}${n}`;
		}
		let a = this._tip(i);
		return x`<button class="dialog-link ${Cn()} ${A("clickable-outline")}" data-tip="act" aria-describedby=${a.id} @click=${() => this._followLink(r)}>${e.text}</button>${a.desc}${n}${this._renderInfoButton(`About ${e.text}`, Yi(i))}`;
	}
	_editHold() {
		let e = [this._editing, this._editingSocket].filter((e) => e !== null);
		return e.some((e) => e.saving) ? "saving" : e.some(ei) ? "dirty" : null;
	}
	_applianceNameHover(e) {
		let t = this._helpers(), n = t ? Ba(e, t) : null, r = n?.kind === "co_socket" ? n.co : null;
		return Fa({
			name: e.name,
			type: e.type,
			pluggedInto: t ? Ai(e, t)?.text ?? null : null,
			uoName: r && t ? ja(r, t) : null,
			effectiveArea: r?.effective_ha_area_id ? P(this._areas.names, r.effective_ha_area_id) : null,
			description: e.description
		});
	}
	_helpers() {
		let e = this._state;
		return e ? (this._helpersCache?.state !== e && (this._helpersCache = {
			state: e,
			h: H(e)
		}), this._helpersCache.h) : null;
	}
	_maybeDebugBadge() {
		return this._debugMode ? x`<span class="debug-mode-badge ${k("debug-badge-text")}">DEBUG</span>` : "";
	}
	get _buildStamp() {
		return dn(this._debugMode, this._build);
	}
	_renderDeleteButton(e) {
		if (!this._debugMode || e.kind === "co_socket") return "";
		let t = e.kind, n = this._tip(J(t, Su(e), { action: "Delete (debug)" }));
		return x`<button
      class="debug-delete-btn ${k("debug-delete-label")}"
      data-tip="act"
      aria-describedby=${n.id}
      aria-label="Debug: delete this ${K[t]}"
      @click=${() => this._openDeleteConfirm(e)}
    >
      <svg class="debug-delete-icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="${$l}"></path>
      </svg>
      <span class="debug-delete-label">Delete</span>
    </button>${n.desc}`;
	}
	_renderMenu() {
		return Pn({
			open: this._menuOpen,
			tip: this._plainTip("Menu"),
			topEntries: Dn,
			groups: On
		}, (e) => this._menuIconPath(e), {
			toggle: () => this._toggleMenu(),
			choose: (e) => this._chooseMenuAction(e),
			openSettings: () => {
				this._closeMenu(), this._openSettings();
			},
			openAbout: () => {
				this._closeMenu(), this._openAbout();
			}
		});
	}
	_menuIconPath(e) {
		return e === "uo" ? Do[this._socketRegion] : fu[e];
	}
	_renderConfirmDialog(e, t) {
		return x`
      <dialog
        class="${e.className} ${M("modal-dialog-box")}"
        @close=${() => e.onClose()}
        @cancel=${(t) => {
			e.isSaving() && t.preventDefault();
		}}
      >
        ${t ? x`
              <div class="dialog-body">
                ${j(t.title, this._buildStamp)}
                <p class=${A("supporting-text")}>${t.message}</p>
                ${t.lines.length > 0 ? x`<ul class="consequence-list ${A("small-text")}">
                        ${t.lines.map((e) => x`<li>${e}</li>`)}
                      </ul>` : ""}
                ${t.error ? x`<p class="error ${A("error-text")}">${t.error}</p>` : ""}
              </div>
              <p class="${t.warning.className} ${A(t.warning.tone)}"><strong class=${A("emphasis")}>${t.warning.text}</strong></p>
              <div class="dialog-actions">
                <button @click=${() => e.onClose()}>Cancel</button>
                <button class=${t.confirm.className} ?disabled=${e.isSaving()} @click=${() => t.confirm.onClick()}>
                  ${t.confirm.label}
                </button>
              </div>
            ` : ""}
      </dialog>
    `;
	}
	_renderDeleteConfirmDialog() {
		let e = this._deleting;
		return this._renderConfirmDialog({
			className: "delete-dialog",
			onClose: () => this._closeDeleteConfirm(),
			isSaving: () => this._deleting?.saving ?? !1
		}, e && {
			title: K[e.kind],
			message: e.message,
			lines: [],
			error: e.error,
			warning: {
				className: "irreversible-warning",
				tone: "error-text",
				text: "!! This cannot be undone !!"
			},
			confirm: {
				className: "danger",
				label: "Delete",
				onClick: () => this._confirmDelete()
			}
		});
	}
	_renderFlushConfirmDialog() {
		let e = this._flushConfirm;
		return this._renderConfirmDialog({
			className: "flush-dialog",
			onClose: () => this._closeFlushConfirm(),
			isSaving: () => this._flushConfirm?.saving ?? !1
		}, e && {
			title: "Flush",
			message: e.message,
			lines: e.lines,
			error: e.error,
			warning: {
				className: "irreversible-warning",
				tone: "error-text",
				text: "!! This cannot be undone !!"
			},
			confirm: {
				className: "danger",
				label: "Flush",
				onClick: () => this._confirmFlush()
			}
		});
	}
	_renderCommitConfirmDialog() {
		let e = this._commitConfirm;
		return this._renderConfirmDialog({
			className: "commit-dialog",
			onClose: () => this._closeCommitConfirm(),
			isSaving: () => this._commitConfirm?.saving ?? !1
		}, e && {
			title: "Commit",
			message: e.message,
			lines: e.lines,
			error: e.error,
			warning: {
				className: "write-warning",
				tone: "warning-text",
				text: "!! This will write to the live system !!"
			},
			confirm: {
				className: "go",
				label: "Commit",
				onClick: () => this._confirmCommit()
			}
		});
	}
	_renderExportDialog() {
		let e = this._editSession ? Rt(this._editSession.commit_entries.length) : null;
		return _n(this._exporting, e, {
			close: () => this._closeExport(),
			cancel: (e) => {
				this._exporting?.saving && e.preventDefault();
			},
			setFormat: (e) => this._updateExport({ format: e }),
			setIncludeHistory: (e) => this._updateExport({ includeHistory: e }),
			run: () => this._runExport()
		}, this._buildStamp);
	}
	_renderFromNamesDialog() {
		return rl(this._fromNames, {
			close: () => this._closeFromNames(),
			cancel: (e) => {
				this._fromNames?.saving && e.preventDefault();
			},
			setFilter: (e) => this._setFromNamesFilter(e),
			setTicks: (e) => this._setFromNamesTicks(e),
			toggleRow: (e) => this._toggleFromNamesRow(e),
			editName: (e, t) => this._editFromNamesName(e, t),
			apply: () => void this._applyFromNames()
		}, {
			renderStagingButton: (e) => this._renderStagingButton(e),
			renderDialogFilter: (e, t, n) => this._renderDialogFilter(e, t, n)
		}, this._buildStamp);
	}
	_renderWallBatchDialog() {
		let e = this._state, t = this._wallBatch;
		return ys(e && t ? {
			dialog: t,
			state: e,
			rows: this._wallBatchRows(),
			areaNames: this._areas.names
		} : null, {
			close: () => this._closeWallBatch(),
			cancel: (e) => {
				this._wallBatch?.saving && e.preventDefault();
			},
			setFilter: (e) => this._setWallBatchFilter(e),
			setChoices: (e) => this._setWallBatchChoices(e),
			toggleRow: (e) => this._toggleWallBatchRow(e),
			chooseRow: (e, t) => this._chooseWallBatch(e, t),
			editName: (e, t) => this._editWallBatchName(e, t),
			apply: () => void this._applyWallBatch()
		}, {
			renderStagingButton: (e) => this._renderStagingButton(e),
			renderDialogFilter: (e, t, n) => this._renderDialogFilter(e, t, n)
		}, this._buildStamp);
	}
	_renderDiscoveredDialog() {
		return cl(this._discovered && this._state ? io(this._discovered, this._state, this._registries()) : null, () => {
			this._discovered = null;
		}, {
			renderMention: (e) => this._renderMention(e, null),
			renderAttrList: (e) => this._renderAttrList(e)
		}, this._buildStamp);
	}
	_renderManageApplianceTypesDialog() {
		let e = this._manageApplianceTypesOpen;
		return Jn(e, e ? Gn(this._state?.appliance_types ?? []) : [], e ? Kn(this._state?.appliances ?? []) : /* @__PURE__ */ new Map(), {
			close: () => {
				this._manageApplianceTypesOpen = !1;
			},
			openCreate: () => {
				this._creatingApplianceType = Hn();
			}
		}, this._buildStamp);
	}
	_renderCreateApplianceTypeDialog() {
		return qn(this._creatingApplianceType, {
			close: () => {
				this._creatingApplianceType = null;
			},
			cancel: (e) => {
				this._creatingApplianceType?.saving && e.preventDefault();
			},
			patch: (e) => {
				this._creatingApplianceType &&= {
					...this._creatingApplianceType,
					...e
				};
			},
			save: () => {
				this._saveCreateApplianceType();
			}
		}, this._buildStamp);
	}
	_renderHostingMark() {
		return x`<svg class="link-icon hosting-mark" viewBox="0 0 24 24" aria-hidden="true">
      <path d="${Xl}"></path>
    </svg>`;
	}
	_renderMeterIcon() {
		return x`<svg class="meter-icon" viewBox="0 0 24 24" role="img" aria-label="Metered">
      <path d="${Ql}"></path>
    </svg>`;
	}
	_renderSocketIdentity(e) {
		return e.monitoring_entity_registry_id === null ? "" : this._renderMeterIcon();
	}
	_renderSocketEndLinkButton(e, t, n, r = "after") {
		return this._renderLinkButton(t && t.socket_count === 0 ? {
			kind: "appliance",
			entity: t
		} : e, n, r);
	}
	_renderSocketLinkButton(e, t, n, r = "after") {
		return this._renderSocketEndLinkButton({
			kind: "co_socket",
			entity: e
		}, t, n, r);
	}
	_linkIconPath(e) {
		switch (e) {
			case "plug": return Kl;
			case "unplug": return Yl;
			case "socket": return Do[this._socketRegion];
			case "hosting": return Xl;
			case "hosted": return Zl;
		}
	}
	_renderOccupantName(e, t, n) {
		return e ? this._renderNameLink({
			kind: "appliance",
			entity: e
		}, n) : t ? this._renderNameLink({
			kind: "co",
			entity: t
		}, n) : n;
	}
	_renderDepartingName(e, t, n) {
		return this._renderSocketDepartingName(e.co_socket_id, e.occupant_device_id === null && e.plugged_into_appliance_id === null, "co_socket", t, n);
	}
	_renderApplianceSocketDepartingName(e, t, n) {
		return this._renderSocketDepartingName(e.appliance_socket_id, e.occupant_device_id === null && e.plugged_into_appliance_id === null, "appliance_socket", t, n);
	}
	_renderSocketDepartingName(e, t, n, r, i) {
		let a = Ul(e, t, r, n);
		if (a === null) return "";
		let o = a.kind === "appliance" ? i.applianceNames : i.coNames;
		return x`<s class="departing ${A("supporting-text", "strike-through")}">${F(o, a.subjectId)}</s>`;
	}
	_renderLinkButton(e, t, n = "after") {
		let r = Uc(e, t), i = this._linkIconPath(r.iconKind), a = this._tip(r.hover), o = r.disabled ? this._renderInfoButton(`About ${r.ariaLabel}`, Yi(r.hover), n === "before" ? "before-host" : "") : "";
		return x`${n === "before" ? o : ""}<button
      class="link-btn ${r.linked ? "linked" : ""} ${r.disabled ? "unavailable" : ""}"
      data-tip="act"
      aria-describedby=${a.id}
      aria-label="${r.ariaLabel}"
      ?disabled=${r.disabled}
      @click=${() => this._openLink(e)}
    >
      <svg class="link-icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="${i}"></path>
      </svg>
    </button>${a.desc}${n === "after" ? o : ""}`;
	}
	_openLink(e) {
		if (!this._state) return;
		let t = H(this._state);
		switch (this._linkRoomFilter = null, this._linkCoFilter = Ms, e.kind) {
			case "appliance":
				this._linking = mc(e.entity, t);
				return;
			case "co":
				this._linking = Sc(e.entity, t);
				return;
			case "co_socket":
				this._linking = Tc(e.entity, t);
				return;
			case "appliance_socket":
				this._linking = Ec(e.entity, t);
				return;
			case "uo":
				this._linking = Dc(e.entity, t);
				return;
		}
	}
	_closeLink() {
		this._linking = null;
	}
	_setLinkSelection(e) {
		!this._linking || this._linking.view !== "picker" || (this._linking = {
			...this._linking,
			selectedId: e
		});
	}
	async _submitLink() {
		let e = this._linking;
		if (!e || e.view !== "picker" || e.selectedId === null || !this.hass) return;
		let t = e.candidates.find((t) => t.id === e.selectedId);
		if (!t || t.disabledBy !== null) return;
		let n = Zs(e, t);
		this._linking = {
			...e,
			saving: !0,
			error: null
		};
		try {
			await this.hass.callWS(n), this._closeLink(), await this._refresh();
		} catch (e) {
			this._linking = ni(this._linking, e), await this._refresh();
		}
	}
	async _submitUnlink() {
		let e = this._linking;
		if (!e || e.view !== "picker" || !e.unlink || !this.hass) return;
		let t = e.unlink;
		this._linking = {
			...e,
			saving: !0,
			error: null
		};
		try {
			await this.hass.callWS({
				type: t.wsType,
				...t.payload
			}), this._closeLink(), await this._refresh();
		} catch (e) {
			this._linking = ni(this._linking, e), await this._refresh();
		}
	}
	_toggleUoRow(e) {
		if (!this._linking || this._linking.view !== "multi") return;
		let t = new Set(this._linking.selectedIds);
		t.has(e) ? t.delete(e) : t.add(e), this._linking = {
			...this._linking,
			selectedIds: t
		};
	}
	_toggleUoCandidateRow(e) {
		if (!this._linking || this._linking.view !== "multi") return;
		let t = new Set(this._linking.selectedCandidateIds);
		t.has(e) ? t.delete(e) : t.add(e), this._linking = {
			...this._linking,
			selectedCandidateIds: t
		};
	}
	_renderUoKind(e, t) {
		let n = Gs(e, t);
		return n === null ? "" : x` <span class=${A("ob-element-name")}>${n}</span>`;
	}
	_renderRowPowering(e) {
		return e.length === 0 ? "" : x`<p class="candidate-note ${k("dialog-field-note")}">
      <span class=${k("dialog-field-prompt")}>${Ts}</span> ${e.join(", ")}
    </p>`;
	}
	async _submitMultiApply() {
		let e = this._linking;
		if (!e || e.view !== "multi" || !this.hass) return;
		let t = e.rows.filter((t) => !e.selectedIds.has(t.deviceId)), n = e.candidates.filter((t) => e.selectedCandidateIds.has(t.deviceId));
		if (t.length === 0 && n.length === 0) return;
		this._linking = {
			...e,
			saving: !0,
			error: null
		};
		let r = this.hass, i = await Jc([...t.map((e) => ({
			item: {
				kind: "unplug",
				deviceId: e.deviceId,
				label: e.label
			},
			message: ec(e)
		})), ...n.map((t) => ({
			item: {
				kind: "plug-in",
				deviceId: t.deviceId,
				label: t.label
			},
			message: $s(e.subjectId, t)
		}))], (e) => r.callWS(e)), a = (e) => i.filter(({ item: t }) => t.kind === e).map(({ item: e, error: t }) => ({
			deviceId: e.deviceId,
			label: e.label,
			message: I(t)
		})), o = a("unplug"), s = a("plug-in");
		if (await this._refresh(), o.length === 0 && s.length === 0) {
			this._closeLink();
			return;
		}
		if (!this._state) {
			this._closeLink();
			return;
		}
		let c = H(this._state), l = c.uosById.get(e.subjectId);
		if (!l) {
			this._closeLink();
			return;
		}
		this._linking = qc(l, c, {
			failures: o,
			candidateFailures: s,
			filter: e.filter
		});
	}
	_pickerDialogTitle(e, t) {
		return x`<span class=${A("ob-element-name")}>${e}</span> ${t.subjectLabel}`;
	}
	_setLinkRoomFilter(e) {
		this._pinLinkRows(), this._linkRoomFilter = e;
		let t = this._linking, n = this._linkCoFilter;
		t && t.view === "picker" && n.kind === "co" && (Cs(t, e).some((e) => e.coId === n.coId) || (this._linkCoFilter = Ms));
	}
	_setLinkCoFilter(e) {
		if (this._pinLinkRows(), this._linkCoFilter = e, e.kind === "co") {
			let t = this._linking;
			if (t && t.view === "picker" && t.kind === "appliance") {
				let n = t.candidates.find((t) => t.coId === e.coId);
				n && (this._linkRoomFilter = n.uoName);
			}
		}
	}
	_pinLinkRows() {
		this._linking &&= Bs(this._linking);
	}
	_setLinkFilter(e) {
		this._linking &&= {
			...Bs(this._linking),
			filter: e
		};
	}
	_renderDialogFilter(e, t, n, r = "") {
		return x`<div class="dialog-filter">
      ${r}<input
        type="search"
        class="dialog-filter-input"
        aria-label="Filter the rows"
        placeholder="Filter…"
        .value=${e}
        ?disabled=${t}
        @input=${(e) => n(e.target.value)}
      />
    </div>`;
	}
	_renderLinkFilterSelect(e, t, n, r, i) {
		return x`
      <div class="edit-field">
        <label for=${e} class=${k("dialog-field-prompt")}>${t}</label>
        <select
          id=${e}
          @change=${(e) => i(e.target.value)}
        >
          ${n.map((e) => x`<option value=${e.value} .selected=${r === e.value}>${e.text}</option>`)}
        </select>
      </div>
    `;
	}
	_renderCandidateItems(e, t) {
		let n = [], r = 0;
		for (; r < t.length;) {
			let i = t[r].groupKey;
			if (i === null) {
				n.push(this._renderCandidateRow(e, t[r])), r += 1;
				continue;
			}
			let a = t[r].groupLabel, o = [];
			for (; r < t.length && t[r].groupKey === i;) o.push(t[r]), r += 1;
			n.push(x`
        <li class="candidate-group">
          <div class="candidate-group-label ${k("dialog-field-note", "emphasis")}">${a === null ? "" : Es(a)}</div>
          ${ks(o[0]) === null ? "" : x`<div class="candidate-context group-context ${k("dialog-field-note")}">${ks(o[0])}</div>`}
          <ul class="candidate-group-items">
            ${o.map((t) => this._renderCandidateRow(e, t))}
          </ul>
        </li>
      `);
		}
		return n;
	}
	_renderUoIdentity(e) {
		return x`${this._renderNameLink({
			kind: "uo",
			entity: e
		}, e.name)}${this._renderAttrList(lo(e, this._uoArea(e)))}`;
	}
	_uoArea(e) {
		return P(this._areas.names, e.ha_area_id);
	}
	_renderCoCandidateLists(e, t, n) {
		let r = xc(Rs(e)), i = xc(t), a = (t, n, r, i, a, o) => x`<section class="link-list" data-list=${t} aria-label=${n}>
        ${r}
        ${i.length === 0 ? x`<p class="no-candidates ${k("dialog-field-note")}">${o}</p>` : this._renderCandidateList(e, a)}
      </section>`;
		return x`<div class="link-lists ${this._linkListsSideBySide(e) ? "side-by-side" : ""}">
      ${a("outlets", "Wall Sockets", ((e) => x`<h4 class="link-list-title ${k("dialog-field-note")}">${e}</h4>`)("Wall Sockets"), r.outlets, i.outlets, nr)}${a("sockets", "Smart device sockets", n, r.sockets, i.sockets, rr)}
    </div>`;
	}
	_renderCandidateList(e, t) {
		return t.length > 0 ? x`<ul class="link-candidates">${this._renderCandidateItems(e, t)}</ul>` : x`<p class="no-candidates ${k("dialog-field-note")}">${tr}</p>`;
	}
	_renderCandidateRow(e, t) {
		return x`
      <li>
        <label class="choice-row ${A("small-text")}">
          <input
            type="radio"
            name="link-candidate"
            .checked=${e.selectedId === t.id}
            ?disabled=${t.disabledBy !== null}
            @change=${() => this._setLinkSelection(t.id)}
          />
          <span class=${t.disabledBy === null ? "" : A("disabled-text")}>${Ds(t)}</span>
          ${t.nonSmart ? x`<span class="non-smart-badge ${k("dialog-field-note")}">Non-smart</span>` : ""}
        </label>
        ${Os(t) === null ? "" : x`<p class="candidate-context ${k("dialog-field-note")}">${Os(t)}</p>`}
        ${t.note === null ? "" : x`<p class="candidate-note ${k("dialog-field-note")}">
              <span class=${k("dialog-field-prompt")}>${ws}</span> ${t.note}
            </p>`}
      </li>
    `;
	}
	_renderPickerDialogBody(e) {
		let t = e.saving ? "saving" : null, n = $c(e, {
			room: this._linkRoomFilter,
			co: this._linkCoFilter
		}), { roomOptions: r, coOptions: i, offeredCount: a } = n, o = i.length > 0 ? this._renderLinkFilterSelect("link-filter-co", "Smart Device:", [
			{
				value: Ns(Ms),
				text: "All available"
			},
			{
				value: Ns({ kind: "all" }),
				text: "All"
			},
			...i.map((e) => ({
				value: Ns({
					kind: "co",
					coId: e.coId
				}),
				text: e.text
			}))
		], Ns(this._linkCoFilter), (e) => this._setLinkCoFilter(Ps(e))) : "", s = n.hasFilterBar ? this._renderDialogFilter(e.filter, e.saving, (e) => this._setLinkFilter(e), n.showsDropdownsInBar ? x`<div class="link-filters">
              ${r.length > 0 ? this._renderLinkFilterSelect("link-filter-room", "Room:", [{
			value: "",
			text: "All"
		}, ...r.map((e) => ({
			value: e,
			text: e
		}))], this._linkRoomFilter ?? "", (e) => this._setLinkRoomFilter(e === "" ? null : e)) : ""}
              ${o}
            </div>` : "") : "", c = n.socketsHeading === "title" ? x`<h4 class="link-list-title ${k("dialog-field-note")}">Smart device sockets</h4>` : x`<div class="link-filters">${o}</div>`;
		return x`
      <div class="dialog-body">
        ${j(x`${this._pickerDialogTitle(n.titleLabel, e)}${this._renderHaDeviceIconLink(e.subjectHaDevice, "inline")}`, this._buildStamp)}
        ${e.currentLabel === null ? "" : x`<p class="plugged-into ${k("dialog-field-note")}">
              <span class=${k("dialog-field-prompt")}>${n.currentWord}</span>
              ${this._renderMention(e.currentLabel, t, this._renderHaDeviceIconLink(e.currentHaDevice, "inline"))}
            </p>`}
        ${e.powering.length > 0 ? x`<p class="plugged-into ${k("dialog-field-note")}"><span class=${k("dialog-field-prompt")}>Powering:</span> ${e.powering.map((e, n) => x`${n > 0 ? ", " : ""}${this._renderMention(e, t)}`)}</p>` : ""}
        ${e.contextLabel === null ? "" : e.contextLabel.placeName === null ? x`<p class="plugged-into ${k("dialog-field-note")}">Not plugged in currently.</p>` : x`<p class="plugged-into ${k("dialog-field-note")}">
                <span class=${k("dialog-field-prompt")}>Plugged into:</span> ${this._renderMention(e.contextLabel.placeName, t, this._renderHaDeviceIconLink(e.contextLabel.placeHaDevice, "inline"))}
              </p>`}
        ${n.loneCandidate ? x`<p class="lone-candidate ${A("supporting-text")}"><span class=${k("dialog-field-prompt")}>${xs(e)}:</span> ${e.candidates[0].fullLabel}</p>` : a > 0 ? x`
                <p class=${k("dialog-section")}>
                  ${n.listHeading}
                </p>
                ${s}
                ${e.kind === "co" ? this._renderCoCandidateLists(e, n.visible, c) : this._renderCandidateList(e, n.visible)}
              ` : ""}
        ${e.error ? x`<p class="error ${A("error-text")}">${e.error}</p>` : ""}
      </div>
      <div class="dialog-actions">
        <button autofocus @click=${() => this._closeLink()}>Cancel</button>
        ${e.unlink ? this._renderStagingButton({
			label: e.unlink.label,
			tip: du,
			className: "danger",
			disabled: n.unplugBusy ? ls : !1,
			onClick: () => this._submitUnlink()
		}) : ""}
        ${n.primary === null ? "" : this._renderStagingButton({
			label: n.primary.label,
			tip: du,
			disabled: n.primary.disabled !== null && Gl[n.primary.disabled],
			onClick: () => this._submitLink()
		})}
      </div>
    `;
	}
	_renderMultiDialogBody(e) {
		let t = Js(e), n = Ys(e), r = Ws(e.rows), i = Ws(e.candidates), a = x`<p class="no-candidates ${k("dialog-field-note")}">${tr}</p>`, o = e.rows.length + e.candidates.length > 1 ? this._renderDialogFilter(e.filter, e.saving, (e) => this._setLinkFilter(e)) : "";
		return x`
      <div class="dialog-body uo-picker">
        ${j(x`<span class=${A("ob-element-name")}>Wall Socket:</span> ${e.subjectLabel}`, this._buildStamp)}
        ${e.candidates.length > 0 ? "" : o}
        ${e.rows.length > 0 ? x`
              <p class=${k("dialog-section")}>Currently plugged in:</p>
              ${t.length === 0 ? a : x`<ul class="link-candidates">
                ${t.map((t) => {
			let n = e.failures.find((e) => e.deviceId === t.deviceId);
			return x`
                    <li>
                      <label class="choice-row ${A("small-text")}">
                        <input
                          type="checkbox"
                          .checked=${e.selectedIds.has(t.deviceId)}
                          @change=${() => this._toggleUoRow(t.deviceId)}
                        />
                        <span>${t.label}</span>${this._renderUoKind(t.kind, r)}
                      </label>
                      ${this._renderRowPowering(t.powering)}
                      ${n ? x`<p class="link-row-error ${k("dialog-field-note", "error-text")}">${n.message}</p>` : ""}
                    </li>
                  `;
		})}
              </ul>`}
            ` : ""}
        ${e.candidates.length > 0 ? x`
              <p class=${k("dialog-section")}>Available to plug in:</p>
              ${o}
              ${n.length === 0 ? a : x`<ul class="link-candidates">
                ${n.map((t) => {
			let n = e.candidateFailures.find((e) => e.deviceId === t.deviceId);
			return x`
                    <li>
                      <label class="choice-row ${A("small-text")}">
                        <input
                          type="checkbox"
                          .checked=${e.selectedCandidateIds.has(t.deviceId)}
                          @change=${() => this._toggleUoCandidateRow(t.deviceId)}
                        />
                        <span>${t.label}</span>${this._renderUoKind(t.kind, i)}
                      </label>
                      ${n ? x`<p class="link-row-error ${k("dialog-field-note", "error-text")}">${n.message}</p>` : ""}
                    </li>
                  `;
		})}
              </ul>`}
            ` : ""}
        ${e.error ? x`<p class="error ${A("error-text")}">${e.error}</p>` : ""}
      </div>
      <div class="dialog-actions">
        <button autofocus @click=${() => this._closeLink()}>Cancel</button>
        ${this._renderStagingButton({
			label: "Apply",
			tip: du,
			disabled: e.saving ? ls : Gc(e) ? fs : !1,
			onClick: () => this._submitMultiApply()
		})}
      </div>
    `;
	}
	_linkListsSideBySide(e) {
		return e.kind !== "co" || this._layoutTier === "narrow" ? !1 : Rs(e).length > 0;
	}
	_renderLinkDialog() {
		let e = this._linking;
		return x`
      <dialog
        class="link-dialog ${e !== null && e.view === "picker" && this._linkListsSideBySide(e) ? "side-by-side" : ""} ${M("modal-dialog-box")}"
        @close=${() => this._closeLink()}
        @cancel=${(e) => {
			this._linking?.saving && e.preventDefault();
		}}
      >
        ${e ? e.view === "picker" ? this._renderPickerDialogBody(e) : this._renderMultiDialogBody(e) : ""}
      </dialog>
    `;
	}
	_renderSocketsList(e) {
		if (!this._state) return "";
		let t = H(this._state), n = this._editHold(), r = Hl(this._state, this._editSession), i = [...t.socketsByCo.get(e) ?? []].sort((e, t) => e.position - t.position);
		if (i.length === 0) return "";
		let a = i.length === 1 ? "Socket" : "Sockets";
		return x`<div class="socket-list" role="group" aria-label=${a}>
      <p class=${k("dialog-section")}>${a}</p>
      <ul>
        ${i.map((e) => {
			let i = Da(e, t), a = r.coSocket.get(e.co_socket_id), o = {
				text: i.name,
				target: i.appliance ? {
					kind: "appliance",
					entity: i.appliance
				} : i.co ? {
					kind: "co",
					entity: i.co
				} : null
			};
			return x`<li class="socket-list-line">
            <span class="socket-list-meter">${this._renderSocketIdentity(e)}</span>
            <span class="socket-list-occupant ${A("supporting-text")}">${a ? this._renderPendingMarker(this._pendingMarkerText(a, t)) : ""}${this._renderMention(o, n)}${this._renderDepartingName(e, r, t)}</span>
            <button
              class="plain-btn"
              aria-label="Edit ${e.alias}"
              @click=${() => this._openSocketEdit(e)}
            >
              Edit
            </button>
          </li>`;
		})}
      </ul>
    </div>`;
	}
	_renderEditDialog(e) {
		let t = this[e], n = t === null ? null : this._helpers(), r = t === null ? null : ti(t, e === "_editingSocket" ? this._editing : null);
		return x`
      <dialog
        class="${Cu[e]} ${M("modal-dialog-box")}"
        @close=${(t) => {
			t.target.open || this._closeEdit(e);
		}}
        @cancel=${(t) => {
			this[e]?.saving && t.preventDefault();
		}}
      >
        ${t ? x`
              <div class="dialog-body">
                ${j(x`<span class=${A("ob-element-name")}>${K[t.kind]}:</span>
                  ${gi(t, n)}${t.kind === "appliance" ? this._renderHaItems(t.id) : ""}
                  ${this._renderHaDeviceIconLink(t.titleHaDevice, "edge")}`, this._buildStamp)}
                ${t.pluggedInto === void 0 ? "" : x`<p class="plugged-into ${k("dialog-field-note")}">
                      <svg class="plugged-into-icon" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="${t.pluggedInto === null ? Yl : Kl}"></path>
                      </svg>${t.pluggedInto === null ? x`<span class=${A("ob-element-name")}>Unplugged</span>` : x`<span class=${k("dialog-field-prompt")}>Plugged into:</span> ${this._renderMention(t.pluggedInto, this._editHold(), this._renderHaDeviceIconLink(t.pluggedIntoHaDevice, "inline"))}`}
                    </p>`}
                ${Ti(t.kind, t.draft, this._state?.appliance_types ?? []).map((n, r) => x`
                    <div class="edit-field ${wi(t.kind, n) ? "dependent" : ""}">
                      <label class=${k("dialog-field-prompt")}>${ci[n] ?? n}</label>
                      ${li.has(n) ? this._renderAreaSelect(t.draft[n], (t) => this._updateDraftField(e, n, t), t.inheritLabel ?? li.get(n)) : n === "appliance_type_id" ? this._renderApplianceTypeSelect(t.draft[n], (t) => this._updateDraftField(e, n, t)) : x`<input
                            ?autofocus=${r === 0}
                            type=${G.has(n) ? "number" : "text"}
                            .step=${G.has(n) ? "1" : ""}
                            .value=${t.draft[n]}
                            @input=${(t) => this._updateDraftField(e, n, t.target.value)}
                          />`}
                    </div>
                  `)}
                ${t.kind === "co" ? this._renderSocketsList(t.id) : ""}
                <ul class="entity-id ${k("dialog-metadata")}">
                  <li class="id-row"><span class=${A("ob-element-name")}>id</span>: ${t.id}</li>
                  ${t.readonlyFields.map(([e, t]) => x`<li><span class=${A("ob-element-name")}>${e}</span>: ${t}</li>`)}
                  ${t.kind === "co" ? this._renderHaDeviceLink(t.id) : ""}
                </ul>
                ${t.error ? x`<p class="error ${A("error-text")}">${t.error}</p>` : ""}
              </div>
              <div class="dialog-actions">
                ${r === null ? "" : x`<p class="dirty-note ${k("dialog-field-note", "warning-text")}" role="status">${wu[r]}</p>`}
                <button @click=${() => this._closeEdit(e)}>Cancel</button>
                <button
                  ?disabled=${t.saving || !this._isEditValid(t)}
                  @click=${() => this._saveEdit(e)}
                >
                  Save
                </button>
              </div>
            ` : ""}
      </dialog>
    `;
	}
	_renderHaDeviceLink(e) {
		return x`<li class="ha-device-link ${k("dialog-field-note")}">
      ${this._renderHaDeviceAnchor(e, "ha-device-text-link", "Open in Home Assistant", void 0)}
    </li>`;
	}
	_renderHaDeviceIconLink(e, t) {
		if (e === null) return "";
		let n = this._state?.cos.find((t) => t.co_id === e)?.alias ?? "device", r = this._renderHaDeviceAnchor(e, `ha-device-icon-link ${t}`, "", `Open ${n} in Home Assistant`);
		return t === "inline" ? x`<span class="ha-gap"> </span>${r}` : r;
	}
	_renderHaDeviceAnchor(e, t, n, r) {
		return this._renderHaAnchor(`/config/devices/device/${encodeURIComponent(e)}`, t, n, r);
	}
	_customPanel() {
		try {
			return window.parent.customPanel;
		} catch {
			return;
		}
	}
	_openInHomeAssistant(e) {
		let t = this._customPanel();
		t === void 0 ? window.parent.location.assign(e) : t.navigate(e);
	}
	_topLocation() {
		try {
			let { pathname: e, search: t } = window.parent.location;
			return {
				pathname: e,
				search: t
			};
		} catch {
			return window.location;
		}
	}
	_renderHaItems(e) {
		let t = (this._haItems[e] ?? []).length > 0, n = this._plainTip(t ? `List the entities for ${this._applianceName(e)}` : this._noHaItemsReason(e));
		return x`<span class="ha-items-wrap"
      ><button
        class="ha-items-btn ${t ? Cn() : A("disabled-text")}"
        data-tip="act"
        aria-label="Home Assistant items"
        aria-haspopup="dialog"
        aria-describedby=${n.id}
        ?disabled=${!t}
        @click=${() => this._openHaItems(e)}
      >
        <svg class="ha-items-icon" viewBox="0 0 24 24" aria-hidden="true">
          <path d="${au}"></path>
        </svg>
        <svg class="ha-items-icon" viewBox="0 0 24 24" aria-hidden="true">
          <path d="${iu}"></path>
        </svg></button
      >${n.desc}</span
    >`;
	}
	_applianceName(e) {
		return F(this._helpers()?.applianceNames ?? /* @__PURE__ */ new Map(), e);
	}
	_haItemsContent() {
		let e = this._haItemsApplianceId ?? (this._editing?.kind === "appliance" && this._editing.haItemsOpen ? this._editing.id : null);
		return e === null ? null : {
			name: this._applianceName(e),
			layout: ol(this._haItems[e] ?? []),
			renderItem: this._renderHaItem
		};
	}
	_noHaItemsReason(e) {
		let t = this._helpers()?.appliancesById.get(e);
		return t !== void 0 && B(t).kind === "co_socket" ? "Not yet created in Home Assistant" : "Not plugged into a Smart Device, so it has no Home Assistant items";
	}
	_renderHaAnchor(e, t, n, r) {
		return x`<a
        class=${t}
        href=${e}
        target="_top"
        aria-label=${qe(r)}
        @click=${(t) => {
			let n = this._customPanel();
			n !== void 0 && (t.preventDefault(), n.navigate(e));
		}}
        >${n}${this._renderHaLogo()}</a
      >`;
	}
	_renderHaLogo() {
		return x`<svg class="ha-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="${ru}"></path>
    </svg>`;
	}
	_renderAreaSelect(e, t, n) {
		let r = this._areas.groups, i = (t) => x`<option value=${t.area_id} .selected=${e === t.area_id}>
        ${t.name}
      </option>`;
		return x`
      <select
        @change=${(e) => t(e.target.value)}
      >
        <option value="" .selected=${e === ""}>${n}</option>
        ${r.map((e) => e.label === null ? e.options.map(i) : x`<optgroup label=${e.label}>${e.options.map(i)}</optgroup>`)}
      </select>
      <p class="area-hint ${k("dialog-field-note")}">${ui}</p>
    `;
	}
	_renderApplianceTypeSelect(e, t) {
		let n = xi(this._state?.appliance_types ?? []);
		return x`
      <select
        @change=${(e) => t(e.target.value)}
      >
        ${e === "" ? x`<option value="" disabled .selected=${!0}>
              — select type —
            </option>` : ""}
        ${n.map((t) => x`<option
              value=${t.appliance_type_id}
              .selected=${e === t.appliance_type_id}
            >
              ${Si(t)}
            </option>`)}
      </select>
    `;
	}
	_renderCreateDialog() {
		let e = this._creating;
		return x`
      <dialog
        class="create-dialog ${M("modal-dialog-box")}"
        @close=${() => this._closeCreate()}
        @cancel=${(e) => {
			this._creating?.saving && e.preventDefault();
		}}
      >
        ${e ? x`
              <div class="dialog-body">
                ${j(`New ${K[e.kind]}`, this._buildStamp)}
                ${Ti(e.kind, e.draft, this._state?.appliance_types ?? []).map((t) => x`
                    <div class="edit-field ${wi(e.kind, t) ? "dependent" : ""}">
                      <label class=${k("dialog-field-prompt")}>${ci[t] ?? t}</label>
                      ${t === "ha_area_id" ? this._renderAreaSelect(e.draft.ha_area_id, (e) => this._updateCreateDraftField("ha_area_id", e), "— none —") : t === "appliance_type_id" ? this._renderApplianceTypeSelect(e.draft.appliance_type_id, (e) => this._updateCreateDraftField("appliance_type_id", e)) : x`<input
                            type=${G.has(t) ? "number" : "text"}
                            .step=${G.has(t) ? "1" : ""}
                            .value=${e.draft[t]}
                            @input=${(e) => this._updateCreateDraftField(t, e.target.value)}
                          />`}
                    </div>
                  `)}
                ${e.error ? x`<p class="error ${A("error-text")}">${e.error}</p>` : ""}
              </div>
              <div class="dialog-actions">
                <button @click=${() => this._closeCreate()}>Cancel</button>
                <button
                  ?disabled=${e.saving || !this._isCreateValid(e)}
                  @click=${() => this._saveCreate()}
                >
                  Create
                </button>
              </div>
            ` : ""}
      </dialog>
    `;
	}
	_renderPowerIcon(e, t, n) {
		return x`<svg class="th-icon ${n ?? ""}" viewBox="0 0 24 24" role="img" aria-label="${t}">
      <path d="${e}"></path>
    </svg>`;
	}
	_setThemeOverride(e) {
		this._themeOverride = e;
		try {
			localStorage.setItem(na, e);
		} catch {}
	}
	_toggleSectionCollapse(e) {
		let t = new Set(this._collapsedSections);
		t.has(e) ? t.delete(e) : t.add(e), this._collapsedSections = t, _a(t);
	}
	_renderSectionCollapseToggle(e, t, n) {
		let r = !n && this._collapsedSections.has(e), i = Za(e, t, Ja(n, r)), a = this._tip(i);
		return x`<div class="section-toggle-row"><button
      class="section-collapse-btn ${k("table-division-heading")}"
      data-tip="act"
      aria-describedby=${a.id}
      aria-expanded="${!r}"
      ?disabled=${n}
      @click=${() => this._toggleSectionCollapse(e)}
    >
      <svg class="collapse-icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="${r ? tu : eu}"></path>
      </svg>
      <span class="tooltip-cue">${pa[e]}</span>
    </button>${a.desc}${this._renderInfoButton(`Counts for ${pa[e]}`, Yi(i))}</div>`;
	}
	_renderInfoButton(e, t, n = "") {
		let r = this._tip(t);
		return x`<button
      type="button"
      class=${n ? `info-btn ${n} ${k("info-cue")}` : `info-btn ${k("info-cue")}`}
      data-tip="info"
      aria-label=${e}
      aria-describedby=${r.id}
    >i</button>${r.desc}`;
	}
	_toggleCardBandGroup(e, t) {
		let n = {
			...this._collapsedCardBandGroups,
			[e]: new Set(this._collapsedCardBandGroups[e])
		}, r = n[e];
		r.has(t) ? r.delete(t) : r.add(t), this._collapsedCardBandGroups = n, Ca(n);
	}
	_renderCardBandGroupToggle(e, t, n, r) {
		let i = !r && this._collapsedCardBandGroups[e].has(t), a = $a(e, t, n, Ja(r, i)), o = this._tip(a);
		return x`<div class="section-toggle-row"><button
      class="section-collapse-btn ${k("table-division-heading")}"
      data-tip="act"
      aria-describedby=${o.id}
      aria-expanded="${!i}"
      ?disabled=${r}
      @click=${() => this._toggleCardBandGroup(e, t)}
    >
      <svg class="collapse-icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="${i ? tu : eu}"></path>
      </svg>
      <span class="tooltip-cue">${va[t]}</span>
    </button>${o.desc}${this._renderInfoButton(`Counts for ${va[t]}`, Yi(a))}</div>`;
	}
	_renderThemeRadios() {
		return x`<fieldset class="theme-options">
      <legend class=${k("dialog-field-prompt")}>Theme</legend>
      ${Object.entries(ea).map(([e, t]) => x`<label class="theme-option choice-row">
          <input
            type="radio"
            name="theme"
            value=${e}
            .checked=${e === this._themeOverride}
            @change=${() => this._setThemeOverride(e)}
          />
          ${t}${e === "system" ? " (default)" : ""}
        </label>`)}
    </fieldset>`;
	}
	_withTooltipBody(e, t) {
		return t === "" ? e : `${e}\n\n${t}`;
	}
	_tip(e) {
		let t = `tip-${this._tipSeq++}`;
		return {
			id: t,
			desc: x`<span class="tip-text" id=${t} hidden data-hover=${e.icon ?? vu} data-blocked=${e.blocked ? "true" : "false"}>${Qi(e)}</span>`
		};
	}
	_plainTip(e) {
		let t = `tip-${this._tipSeq++}`;
		return {
			id: t,
			desc: x`<span class="tip-text" id=${t} hidden>${e}</span>`
		};
	}
	_renderTrayIcon(e) {
		return x`<svg class="tray-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${e}"></path></svg>`;
	}
	_renderStagingButton(e) {
		let t = e.disabled !== !1, n = t ? e.disabled.reason : e.tip;
		if (this._mode !== "batch" || n === null) return x`<button
        class="staging-btn ${e.className ?? ""}"
        ?disabled=${t}
        @click=${e.onClick}
      >${this._mode === "batch" ? this._renderTrayIcon(ou) : ""}${e.label}</button>`;
		let r = this._plainTip(n);
		return x`<button
      class="staging-btn ${e.className ?? ""}"
      data-tip="act"
      aria-describedby=${r.id}
      ?disabled=${t}
      @click=${e.onClick}
    >${this._renderTrayIcon(ou)}${e.label}</button>${r.desc}`;
	}
	_pendingMarkerText(e, t) {
		let n = (e) => {
			let n = t.socketsById.get(e);
			if (n === void 0) return N(null);
			let r = F(t.coNames, n.co_id);
			return (t.socketsByCo.get(n.co_id)?.length ?? 0) > 1 ? `Socket ${Zn(n)} of ${r}` : r;
		}, r = (e) => {
			let n = t.applianceSocketsById.get(e);
			if (n === void 0) return N(null);
			let r = F(t.applianceNames, n.appliance_id);
			return (t.socketsByAppliance.get(n.appliance_id)?.length ?? 0) > 1 ? `Socket ${n.position} of ${r}` : r;
		}, i = (e) => t.uoNames.has(e) ? `Wall Socket ${F(t.uoNames, e)}` : N(null), a = (e) => e === null ? null : e.kind === "uo" ? i(e.id) : e.kind === "appliance_socket" ? r(e.id) : n(e.id), o = e.map((e) => Wl(F(e.kind === "appliance" ? t.applianceNames : t.coNames, e.subjectId), a(e.from), a(e.to)));
		return this._withTooltipBody("Pending:", o.join("\n"));
	}
	_renderPendingMarker(e) {
		let t = this._plainTip(e);
		return x`<button type="button" class="pending-marker ${k("pending-marker")}" data-tip="info" aria-label="Pending change" aria-describedby=${t.id}>*</button>${t.desc}`;
	}
	_renderConsequenceLine(e, t) {
		let n = (e, n) => {
			switch (e) {
				case "appliance": return F(t.applianceNames, n);
				case "co_socket": return F(t.coSocketLabels, n);
				case "appliance_socket": return F(t.applianceSocketLabels, n);
				case "co": return F(t.coNames, n);
				case "uo": return F(t.uoNames, n);
			}
		}, r = e.ids.map((e) => n(e.role, e.id));
		switch (e.command) {
			case "create_plugged_into":
			case "assign_co_to_co_socket":
			case "assign_appliance_to_appliance_socket":
			case "assign_co_to_appliance_socket": return `${e.verb} ${r[0]} into ${r[1]}`;
			case "assign_co_to_uo":
			case "assign_appliance_to_uo": return `${e.verb} ${r[0]} to ${r[1]}`;
			default: return `${e.verb} ${r[0]}`;
		}
	}
	_renderConsequenceLines(e, t) {
		return e.map((e, n) => {
			let [r, ...i] = e.entries.map((e) => this._renderConsequenceLine(e, t));
			return [`${n + 1}. ${r}`, ...i.map((e) => `    ${e}`)].join("\n");
		});
	}
	_renderSessionToolbar(e, t) {
		let n = Ll(e), r = this._withTooltipBody(n.undo.title, this._renderConsequenceLines(Fl(e), t).join("\n")), i = this._withTooltipBody(n.redo.title, this._renderConsequenceLines(Il(e), t).join("\n")), a = this._withTooltipBody(n.commit.title, this._renderConsequenceLines(Nl(e), t).join("\n")), o = this._withTooltipBody(n.flush.title, this._renderConsequenceLines(Pl(e), t).join("\n")), s = this._plainTip(r), c = this._plainTip(i), l = this._plainTip(a), u = this._plainTip(o);
		return x`
      <div class="session-toolbar">
        <button
          class="session-btn ${A("small-text", "emphasis")}"
          data-tip="act"
          aria-describedby=${s.id}
          ?disabled=${n.undo.disabled}
          @click=${() => this._runSessionCommand("outlet_binder/edit_session_undo")}
        >
          ${this._renderTrayIcon(su)}Undo${n.undo.count > 0 ? ` (${n.undo.count})` : ""}
        </button>${s.desc}
        <button
          class="session-btn ${A("small-text", "emphasis")}"
          data-tip="act"
          aria-describedby=${c.id}
          ?disabled=${n.redo.disabled}
          @click=${() => this._runSessionCommand("outlet_binder/edit_session_redo")}
        >
          ${this._renderTrayIcon(cu)}Redo${n.redo.count > 0 ? ` (${n.redo.count})` : ""}
        </button>${c.desc}
        <button
          class="session-btn go ${A("small-text", "emphasis")}"
          data-tip="act"
          aria-describedby=${l.id}
          ?disabled=${n.commit.disabled}
          @click=${() => this._openCommitConfirm(e, t)}
        >
          ${this._renderTrayIcon(lu)}Commit${n.commit.count > 0 ? ` (${n.commit.count})` : ""}
        </button>${l.desc}
        <button
          class="session-btn danger ${A("small-text", "emphasis")}"
          data-tip="act"
          aria-describedby=${u.id}
          ?disabled=${n.flush.disabled}
          @click=${() => this._openFlushConfirm(e, t)}
        >
          ${this._renderTrayIcon(uu)}Flush${n.flush.count > 0 ? ` (${n.flush.count})` : ""}
        </button>${u.desc}
      </div>
    `;
	}
	async _runSessionCommand(e) {
		if (this.hass) {
			this._error = null;
			try {
				await this.hass.callWS({ type: e }), await this._refresh();
			} catch (e) {
				await this._refresh(), this._error = Qn("Edit session command failed", e);
			}
		}
	}
	_openFlushConfirm(e, t) {
		let n = e.undo_group_count + e.redo_group_count;
		this._flushConfirm = {
			message: `Discard ${Ol(n, "staged change")}?`,
			lines: this._renderConsequenceLines(Pl(e), t),
			saving: !1,
			error: null
		};
	}
	_closeFlushConfirm() {
		this._flushConfirm = null;
	}
	async _confirmFlush() {
		let e = this._flushConfirm;
		if (!(!e || !this.hass)) {
			this._flushConfirm = {
				...e,
				saving: !0,
				error: null
			};
			try {
				await this.hass.callWS({ type: "outlet_binder/edit_session_flush" }), this._closeFlushConfirm(), await this._refresh();
			} catch (t) {
				this._flushConfirm = {
					...e,
					saving: !1,
					error: I(t)
				};
			}
		}
	}
	_openCommitConfirm(e, t) {
		this._commitConfirm = {
			message: `Apply ${Ol(e.undo_group_count, "staged change")}?`,
			lines: this._renderConsequenceLines(Nl(e), t),
			saving: !1,
			error: null
		};
	}
	_closeCommitConfirm() {
		this._commitConfirm = null;
	}
	async _confirmCommit() {
		let e = this._commitConfirm;
		if (!(!e || !this.hass)) {
			this._commitConfirm = {
				...e,
				saving: !0,
				error: null
			};
			try {
				await this.hass.callWS({ type: "outlet_binder/edit_session_commit" }), this._closeCommitConfirm(), await this._refresh();
			} catch (t) {
				this._commitConfirm = {
					...e,
					saving: !1,
					error: I(t)
				}, await this._refresh();
			}
		}
	}
	render() {
		let e = this._editSession?.failed_entry ?? null, t = this._state ? this._deriveMainView(this._state) : null;
		return this._tipSeq = 0, x`
      ${this._renderEditDialog("_editing")} ${this._renderEditDialog("_editingSocket")} ${this._renderLinkDialog()} ${this._renderCreateDialog()}
      ${this._renderDeleteConfirmDialog()} ${this._renderFlushConfirmDialog()}
      ${this._renderCommitConfirmDialog()}
      ${il(this._renderThemeRadios(), () => this._closeSettings(), this._buildStamp)}
      ${Vn({
			build: this._build,
			haVersion: this.hass?.config?.version ?? null,
			schemaVersion: this._schemaVersion
		}, this._renderHaAnchor(Xn(Fn), "about-link", "Outlet Binder in Home Assistant Settings", void 0), () => this._closeAbout(), this._buildStamp)}
      ${sl(this._haItemsContent(), () => this._closeHaItems(), this._buildStamp)}
      ${this._renderFromNamesDialog()} ${this._renderWallBatchDialog()}
      ${this._renderExportDialog()}
      ${this._renderDiscoveredDialog()}
      ${this._renderManageApplianceTypesDialog()}
      ${this._renderCreateApplianceTypeDialog()}
      ${this._renderHeaderBar()}
      ${this._editSession && t && (this._mode === "batch" || this._editSession.entry_count > 0) ? x`<div class="toolbar-row">
              ${this._renderSessionToolbar(this._editSession, t.h)}
            </div>` : ""}
      ${this._layoutTier !== "wide" && t ? this._renderTabRow(t.state, t.matches) : ""}
      <div class="scroll-region">
        ${this._loading && !this._state ? x`<p class=${A("supporting-text")}>Loading…</p>` : ""}
        ${this._error ? x`<p class="error ${A("error-text")}">${this._error}</p>` : ""}
        ${e ? x`<p class="error ${A("error-text")}">
              Staged change #${e.entry_seq} (${e.command}) failed:
              ${$n(e.message)} The rows below show state up to that point.
            </p>` : ""}
        ${t ? this._renderStructuredView(t.state, t.h, t.pending, t.matches) : ""}
      </div>
      <div class="tooltip-popover ${M("hover-box")}" popover="manual" aria-hidden="true"></div>
    `;
	}
	_deriveMainView(e) {
		let t = H(e);
		return {
			state: e,
			h: t,
			pending: Hl(e, this._editSession),
			matches: this._mainMatches(e, t)
		};
	}
	_mainTextSources(e) {
		return {
			h: e,
			coModel: (e) => this._coDevice(e),
			uoArea: (e) => this._uoArea(e)
		};
	}
	_mainMatches(e, t) {
		return Eo(this._mainFilter, Ua(t), e.appliances, e.uos, this._layoutTier === "narrow" ? "cards" : "table", this._mainTextSources(t));
	}
	_renderHeaderBar() {
		return x`<div class="header-bar">
      <h1 class=${k("page-title")}>${this._maybeDebugBadge()} Outlet &amp; Appliance Binding</h1>
      <div class="header-controls">${this._renderMainFilter()}${this._renderMenu()}</div>
    </div>`;
	}
	_renderMainFilter() {
		let e = this._plainTip("Filter"), t = this._plainTip("Close the filter");
		return cs({
			open: this._filterOpen,
			pos: this._filterPos,
			text: this._mainFilter,
			tip: e,
			closeTip: t
		}, {
			show: () => void this._showMainFilter(),
			close: () => this._closeMainFilter(),
			setText: (e) => {
				this._mainFilter = e;
			},
			startDrag: (e) => this._startFilterDrag(e),
			moveDrag: (e) => this._moveFilterDrag(e),
			endDrag: () => this._endFilterDrag()
		});
	}
	async _showMainFilter() {
		this._filterOpen || (this._filterOpen = !0, await this.updateComplete, this._mainFilterInputEl?.focus());
	}
	_startFilterDrag(e) {
		let t = this._mainFilterEl;
		if (!t) return;
		e.preventDefault();
		let n = t.getBoundingClientRect();
		this._filterDrag = Ar({
			x: e.clientX,
			y: e.clientY
		}, n), e.currentTarget.setPointerCapture?.(e.pointerId);
	}
	_moveFilterDrag(e) {
		if (!this._filterDrag) return;
		let t = jr({
			x: e.clientX,
			y: e.clientY
		}, this._filterDrag);
		this._placeMainFilter(t.left, t.top);
	}
	_endFilterDrag() {
		this._filterDrag = null;
	}
	_placeMainFilter(e, t) {
		let n = this._mainFilterEl, r = n?.parentElement;
		if (!n || !r) return;
		let i = n.getBoundingClientRect();
		this._filterPos = Mr({
			left: e,
			top: t
		}, {
			width: i.width,
			height: i.height
		}, {
			width: window.innerWidth,
			height: window.innerHeight
		}, r.getBoundingClientRect());
	}
	_keepMainFilterOnScreen() {
		if (!this._filterPos || !this._mainFilterEl) return;
		let e = this._mainFilterEl.getBoundingClientRect();
		this._placeMainFilter(e.left, e.top);
	}
	_closeMainFilter() {
		this._mainFilter = "", this._filterOpen = !1, this._filterPos = null, this._filterDrag = null, this.updateComplete.then(() => this._mainFilterOpenEl?.focus());
	}
	_renderTabRow(e, t) {
		let n = {
			devices: e.cos.length,
			appliances: e.appliances.length,
			uos: e.uos.length
		};
		return x`<div
      class="tab-row ${this._layoutTier === "narrow" ? "narrow" : ""}"
      role="tablist"
      aria-label="Tables"
      @keydown=${(e) => this._onTabKeydown(e)}
    >
      ${U.map((e) => {
			let r = e === this._activeTab;
			return x`<button
          type="button"
          role="tab"
          class="tab-btn ${k("tab-label")}"
          id="tab-${e}"
          aria-controls="tabpanel"
          aria-label=${Dr(e, n[e], t.filtering ? t.counts[e] : null)}
          aria-selected=${r ? "true" : "false"}
          tabindex=${r ? "0" : "-1"}
          @click=${() => this._selectTab(e)}
        ><span class="tab-name">${wr[e]}</span> <span class="tab-count">(${n[e]})</span>${t.filtering ? x` <span class="tab-match ${A("small-text")}">${Er(t.counts[e])}</span>` : ""}</button>`;
		})}
    </div>`;
	}
	_selectTab(e) {
		this._activeTab = e, Ea(e);
	}
	_onTabKeydown(e) {
		let t = Or(this._activeTab, e.key);
		t !== null && (e.preventDefault(), this._selectTab(t), this.updateComplete.then(() => this.renderRoot.querySelector(`#tab-${t}`)?.focus()));
	}
	_renderStructuredView(e, t, n, r) {
		if (this._layoutTier === "wide") return x`
        <div class="panes">
          <div class="pane pane-side">${this._renderApplianceCards(e, t, n, r)}</div>
          <div class="pane pane-main">${this._renderCoTable(e, t, n, r)}</div>
          <div class="pane pane-side">${this._renderUoCards(e, t, n, r)}</div>
        </div>
      `;
		let i = this._activeTab === "devices" ? this._layoutTier === "narrow" ? this._renderCoCards(e, t, n, r) : this._renderCoTable(e, t, n, r) : this._activeTab === "appliances" ? this._renderApplianceCards(e, t, n, r) : this._renderUoCards(e, t, n, r);
		return x`
      <div class="panes">
        <div class="pane pane-single" id="tabpanel" role="tabpanel" aria-labelledby="tab-${this._activeTab}">
          ${i}
        </div>
      </div>
    `;
	}
	_renderCardBand(e, t, n, r, i, a) {
		let o = i ? n.filter(a) : n;
		if (i && o.length === 0) return "";
		let s = !i && this._collapsedCardBandGroups[e].has(t);
		return x`
      <div class="card-section-header section-${t === "isolated" ? "isolated" : "in-use"}" role="group" aria-label="${va[t]}">
        ${this._renderCardBandGroupToggle(e, t, n.length, i)}
      </div>
      ${s ? "" : o.length === 0 ? x`<div class="card-none ${Z}">— none —</div>` : o.map(r)}
    `;
	}
	_renderNoMainMatch(e, t) {
		return e && !t ? x`<p class="no-filter-match ${A("supporting-text")}">${tr}</p>` : "";
	}
	_renderApplianceCards(e, t, n, r) {
		let { isolated: i, inUse: a } = da(e), o = (e) => r.appliances.has(e.appliance_id), s = this._plainTip("New Appliance"), c = (e, r) => {
			let i = n.appliance.get(e.appliance_id), a = Ba(e, t), o = Co(e, t);
			return x`<div
        class="entity-card appliance-card ${r ? Z : ""} ${i ? "pending" : ""}"
        role="group"
        aria-label=${e.name}
      >
        <div class="card-line card-identity">
          ${this._renderDeleteButton({
				kind: "appliance",
				entity: e
			})}
          ${this._renderNameLink({
				kind: "appliance",
				entity: e
			}, e.name)}
          ${e.socket_count > 0 ? x`<span class="appliance-socket-count ${k("dialog-field-note")}">${e.socket_count} ${e.socket_count === 1 ? "socket" : "sockets"}</span>` : ""}
          ${e.socket_count > 0 && B(e).kind === "co_socket" ? this._renderHaItems(e.appliance_id) : ""}
        </div>
        <div class="card-line appliance-connection">
          ${a === null || o === null ? "" : x`<span class="connection-host">${"in"}
                  ${this._renderNameLink(a.kind === "co_socket" ? {
				kind: "co",
				entity: a.co
			} : a.kind === "appliance_socket" ? {
				kind: "appliance",
				entity: a.appliance
			} : {
				kind: "uo",
				entity: a.uo
			}, o.name, o.suffix ?? "")}</span>`}
          ${i ? this._renderPendingMarker(this._pendingMarkerText(i, t)) : ""}
          ${this._renderLinkButton({
				kind: "appliance",
				entity: e
			}, t)}
        </div>
      </div>`;
		};
		return x`
      <div class="card-header">
        <button class="create-btn ${A("small-text", "emphasis")}" data-tip="act" aria-describedby=${s.id} @click=${() => this._openCreate("appliance")}>
          Add Appliance
        </button>${s.desc}
      </div>
      <div class="entity-cards appliance-cards">
        ${this._renderCardBand("appliance", "isolated", i, (e) => c(e, !0), r.filtering, o)}
        ${this._renderCardBand("appliance", "in_use", a, (e) => c(e, !1), r.filtering, o)}
        ${this._renderNoMainMatch(r.filtering, r.appliances.size > 0)}
      </div>
    `;
	}
	_renderUoCards(e, t, n, r) {
		let { isolated: i, inUse: a } = fa(e), o = (e) => r.uos.has(e.uo_id), s = this._plainTip("New Wall Socket"), c = (e, r) => {
			let i = n.uo.get(e.uo_id), a = Va(e, t), o = Ha(e, t);
			return x`<div
        class="entity-card uo-card ${r ? Z : ""} ${i ? "pending" : ""}"
        role="group"
        aria-label=${e.name}
      >
        <div class="card-line card-identity">
          <div class="entity-flank-content">
            ${this._renderDeleteButton({
				kind: "uo",
				entity: e
			})}
            ${this._renderNameLink({
				kind: "uo",
				entity: e
			}, e.name)}
            ${this._renderAttrList(lo(e, this._uoArea(e)))}
          </div>
        </div>
        <div class="card-line uo-connection">
          ${i ? this._renderPendingMarker(this._pendingMarkerText(i, t)) : ""}
          ${this._renderLinkButton({
				kind: "uo",
				entity: e
			}, t)}
          ${a.length > 0 ? x`<span class="uo-occupants">${oo}
                  <span class="uo-occupant-list">${a.map((e) => x`<div>${this._renderNameLink({
				kind: "co",
				entity: e
			}, e.alias)}</div>`)}</span></span>` : ""}
          ${o.length > 0 ? x`<span class="uo-occupants">${so}
                  <span class="uo-occupant-list">${o.map((e) => x`<div>${this._renderNameLink({
				kind: "appliance",
				entity: e
			}, e.name)}</div>`)}</span></span>` : ""}
        </div>
      </div>`;
		};
		return x`
      <div class="card-header">
        <button class="create-btn ${A("small-text", "emphasis")}" data-tip="act" aria-describedby=${s.id} @click=${() => this._openCreate("uo")}>
          Add Wall Socket
        </button>${s.desc}
      </div>
      <div class="entity-cards uo-cards">
        ${this._renderCardBand("uo", "isolated", i, (e) => c(e, !0), r.filtering, o)}
        ${this._renderCardBand("uo", "in_use", a, (e) => c(e, !1), r.filtering, o)}
        ${this._renderNoMainMatch(r.filtering, r.uos.size > 0)}
      </div>
    `;
	}
	_renderDeviceInfo(e) {
		let t = this._coDevice(e);
		return x`<div class="card-name">
      ${this._renderDeleteButton({
			kind: "co",
			entity: e
		})}
      ${this._renderNameLink({
			kind: "co",
			entity: e
		}, e.alias, this._maybeNewBadge(e.co_id))}
      <span class="card-model ${k("dialog-field-note")}">${fo(t, "cards")}</span>
    </div>`;
	}
	_coNameHover(e) {
		let t = this._coDevice(e), n = this._helpers(), r = this._areas.names;
		return Pa({
			name: e.alias,
			integration: pr(this.hass?.entities, e.co_id),
			model: t.model,
			uoName: n ? ja(e, n) : null,
			effectiveArea: e.effective_ha_area_id ? P(r, e.effective_ha_area_id) : null,
			deviceArea: t.area_id ? P(r, t.area_id) : null
		});
	}
	_renderCoBox(e, t) {
		let n = this._coDevice(e), r = Oa(e, t);
		return x`<div class="co-box">
      <div class="co-box-identity">
        ${this._debugMode ? x`<div class="co-box-delete">${this._renderDeleteButton({
			kind: "co",
			entity: e
		})}</div>` : ""}
        <div class="co-box-name ${A("medium")}">
          ${this._renderNameLink({
			kind: "co",
			entity: e
		}, e.alias, this._maybeNewBadge(e.co_id))}
        </div>
        <div class="co-box-model ${k("dialog-field-note")}">${fo(n, "table")}</div>
      </div>
      ${r === null ? "" : x`<div class="co-box-plugged ${k("dialog-field-note")}">${r}</div>`}
    </div>`;
	}
	_renderCoCards(e, t, n, r) {
		let i = Ua(t), a = Ga(e, t), o = r.filtering;
		return x`<div class="entity-cards co-cards">
      ${gu.map((e) => {
			let s = i[e].map((t, n) => ({
				block: t,
				key: So(e, n)
			})).filter(({ key: e }) => !o || r.blocks.has(e));
			return s.length === 0 ? "" : this._renderCoCardSection(e, s, a[e], o, t, n);
		})}
      ${this._renderNoMainMatch(o, r.blocks.size > 0)}
    </div>`;
	}
	_renderCoCardSection(e, t, n, r, i, a) {
		let o = !r && this._collapsedSections.has(e);
		return x`
      <div class="card-section-header section-${e}" role="group" aria-label="${pa[e]}">
        ${this._renderSectionCollapseToggle(e, n, r)}
      </div>
      ${o ? "" : t.map(({ block: e, key: t }) => {
			let n = e.uoId === null ? null : i.uosById.get(e.uoId) ?? null;
			return e.rows.map((e) => this._renderCoCardRow(e, n, t, i, a));
		})}
    `;
	}
	_renderCoCardRow(e, t, n, r, i) {
		switch (e.kind) {
			case "live": return this._renderCoCard(e.co, t, n, r, i);
			case "live_appliance": return this._renderApplianceCoCard(e.appliance, t, n, r, i);
			case "copy":
			case "copy_appliance": return "";
			case "direct": return this._renderCoDirectCard(e.appliance, t, n, r);
		}
	}
	_renderApplianceSocketIdentity(e) {
		return x`<span class="appliance-socket-num ${k("dialog-field-note")}">${e.position}</span>`;
	}
	_renderCardSocketLine(e, t, n, r, i, a, o) {
		let { appliance: s, co: c, name: l } = Da(e, o);
		return x`<div class="card-line socket-line ${t ? Z : ""}">
      ${i(s)}
      ${r}
      ${n ? this._renderPendingMarker(this._pendingMarkerText(n, o)) : ""}
      ${this._renderOccupantName(s, c, l)}${a}
    </div>`;
	}
	_renderChainCardFooter(e, t, n, r, i, a, o) {
		return x`<div class="card-line uo-line ${n ? Z : ""}">
      ${r === null ? t ? this._renderCoCardUoText(t) : "" : x`<span class="entity-flank-content uo-text host-text"><span class="host-name">${r}</span>${i === null ? "" : x`<span class="power-source ${k("dialog-field-note")}">${i}</span>`}</span>`}
      ${a ? this._renderPendingMarker(this._pendingMarkerText(a, o)) : ""}
      ${this._renderLinkButton(e, o)}
    </div>`;
	}
	_renderApplianceCoCard(e, t, n, r, i) {
		let a = r.socketsByAppliance.get(e.appliance_id) ?? [], o = i.appliance.get(e.appliance_id), s = !r.applianceIsFullyChained(e), c = t === null || !r.uoIsFullyChained(t), l = ka(e, r), u = l === null ? null : Aa(e, r);
		return x`<div
      class="entity-card co-card appliance-co-card ${s ? Z : ""} ${o ? "pending" : ""}"
      role="group"
      aria-label=${e.name}
      data-block=${n}
    >
      <div class="card-identity">
        <div class="card-name">
          ${this._renderDeleteButton({
			kind: "appliance",
			entity: e
		})}
          ${this._renderNameLink({
			kind: "appliance",
			entity: e
		}, e.name)}
          <span class="non-smart-badge ${k("dialog-field-note")}">Non-smart</span>
          ${B(e).kind === "co_socket" ? this._renderHaItems(e.appliance_id) : ""}
          ${e.type ? x`<span class="card-model ${k("dialog-field-note")}">(${e.type})</span>` : ""}
        </div>
      </div>
      ${a.map((t) => this._renderCardSocketLine(t, !r.applianceSocketIsFullyChained(e, t), i.applianceSocket.get(t.appliance_socket_id), this._renderApplianceSocketIdentity(t), (e) => this._renderSocketEndLinkButton({
			kind: "appliance_socket",
			entity: t
		}, e, r), this._renderApplianceSocketDepartingName(t, i, r), r))}
      ${this._renderChainCardFooter({
			kind: "appliance",
			entity: e
		}, t, c, l, u, o, r)}
    </div>`;
	}
	_renderCoCardSocketLine(e, t, n, r) {
		return this._renderCardSocketLine(t, !n.socketIsFullyChained(e, t), r.coSocket.get(t.co_socket_id), this._renderSocketIdentity(t), (e) => this._renderSocketLinkButton(t, e, n), this._renderDepartingName(t, r, n), n);
	}
	_renderCoCard(e, t, n, r, i) {
		let a = r.socketsByCo.get(e.co_id) ?? [], o = i.co.get(e.co_id), s = !r.coIsFullyChained(e), c = t === null || !r.uoIsFullyChained(t), l = ka(e, r), u = l === null ? null : Aa(e, r);
		return x`<div
      class="entity-card co-card ${s ? Z : ""} ${o ? "pending" : ""}"
      role="group"
      aria-label=${e.alias}
      data-block=${n}
    >
      <div class="card-identity">${this._renderDeviceInfo(e)}</div>
      ${a.map((t) => this._renderCoCardSocketLine(e, t, r, i))}
      ${this._renderChainCardFooter({
			kind: "co",
			entity: e
		}, t, c, l, u, o, r)}
    </div>`;
	}
	_renderCoCardUoText(e) {
		return x`<span class="entity-flank-content uo-text">
      ${this._renderUoIdentity(e)}
    </span>`;
	}
	_renderCoDirectCard(e, t, n, r) {
		return x`<div
      class="entity-card co-card direct-card"
      role="group"
      aria-label=${e.name}
      data-block=${n}
    >
      <div class="card-line">
        ${this._renderNameLink({
			kind: "appliance",
			entity: e
		}, e.name)}
        ${this._renderLinkButton({
			kind: "appliance",
			entity: e
		}, r)}
      </div>
      <div class="card-line uo-line">
        ${t ? this._renderCoCardUoText(t) : ""}
      </div>
    </div>`;
	}
	_renderCoTable(e, t, n, r) {
		let i = Ua(t), a = Ga(e, t), o = {
			h: t,
			pending: n,
			matches: r,
			sectionCounts: a,
			nextShade: Tl()
		};
		return x`
      <table class="structured-table co-table">
        ${this._renderCoTableHead({
			appliances: e.appliances.length,
			cos: e.cos.length,
			...Sl(a),
			uos: e.uos.length
		})} ${wl(gu, i, r).map((e) => this._renderCoSection(e, o))}
      </table>
      ${this._renderNoMainMatch(r.filtering, r.blocks.size > 0)}
    `;
	}
	_renderCoTableHead(e) {
		let t = this._tip(eo("appliance", e)), n = this._tip(eo("co", e)), r = this._tip(eo("uo", e)), i = x`${this._renderPowerIcon(Kl, "Plug", "plug")}${this._renderPowerIcon(Yl, "Unplug", "unplug")}`;
		return x`<thead>
          <tr>
            <th class="th-appliance ${k("column-heading")}">
              <div class="th-stack">
                <span class="th-content section-count-tooltip" tabindex="0" data-tip="info" aria-describedby=${t.id}>Appliances<sup class="info-cue ${k("info-cue")}" aria-hidden="true">i</sup></span>${t.desc}
              </div>
            </th>
            <th class="th-connection ${k("column-heading")}"><div class="th-row">${i}</div></th>
            <th class="th-co ${k("column-heading")}" colspan="2">
              <div class="th-stack">
                <span class="th-content section-count-tooltip" tabindex="0" data-tip="info" aria-describedby=${n.id}>Smart devices &amp; Sockets<sup class="info-cue ${k("info-cue")}" aria-hidden="true">i</sup></span>${n.desc}
              </div>
            </th>
            <th class="th-connection ${k("column-heading")}"><div class="th-row">${i}</div></th>
            <th class="th-uo ${k("column-heading")}">
              <div class="th-stack">
                <span class="th-content section-count-tooltip" tabindex="0" data-tip="info" aria-describedby=${r.id}>Wall Sockets<sup class="info-cue ${k("info-cue")}" aria-hidden="true">i</sup></span>${r.desc}
              </div>
            </th>
          </tr>
        </thead>`;
	}
	_renderCoSection({ section: e, blocks: t, headed: n, spacerBefore: r }, i) {
		let { matches: a, sectionCounts: o } = i;
		return x`
      ${r ? x`<tbody>
                  ${mu(pu)}
                </tbody>` : ""}
      ${n ? x`<tbody>
                <tr class="section-header section-${e}" aria-label="${pa[e]}">
                  <td colspan="${pu}">
                    ${this._renderSectionCollapseToggle(e, o[e], a.filtering)}
                  </td>
                </tr>
              </tbody>` : ""}
      ${t.map((t, n) => {
			let r = So(e, n), o = Cl(a, this._collapsedSections, e, r);
			return x`${hu(o)}${this._renderCoBlock(t, r, o, i)}`;
		})}
    `;
	}
	_renderCoBlock(e, t, n, r) {
		let { h: i, pending: a } = r, o = xl(i.socketsByCo, e, i.socketsByAppliance), s = e.uoId === null ? null : i.uosById.get(e.uoId) ?? null, c = s === null || !i.uoIsFullyChained(s), l = r.nextShade(), u = !1, d = () => u ? "" : (u = !0, x`<td rowspan="${o}" class="uo-cell ${c ? Z : ""}">
          ${s ? x`<div class="entity-flank-content">
                ${this._renderUoIdentity(s)}
              </div>` : ""}
        </td>`), f = e.rows.flatMap((e) => [...e.gapBefore ? [mu(5)] : [], ...this._renderCoRows(e, d, i, a)]);
		return x`<tbody class="${l} ${n ? "collapsed" : ""}" ?inert=${n} data-block=${t}>${f}</tbody>`;
	}
	_renderCoRows(e, t, n, r) {
		switch (e.kind) {
			case "live": return this._renderLiveRows(e.co, t, n, r);
			case "copy": return this._renderCopyRows(La(e.co, e.sockets, n), e.sockets.map((e) => this._renderSocketIdentity(e)), t);
			case "live_appliance": return this._renderLiveApplianceRows(e.appliance, t, n, r);
			case "copy_appliance": return this._renderCopyRows(Ra(e.appliance, e.sockets, n), e.sockets.map((e) => this._renderApplianceSocketIdentity(e)), t);
			case "direct": return [this._renderDirectRow(e.appliance, t, n)];
		}
	}
	_renderApplianceBox(e, t) {
		let n = ka(e, t);
		return x`<div class="co-box appliance-box">
      <div class="co-box-identity">
        ${this._debugMode ? x`<div class="co-box-delete">${this._renderDeleteButton({
			kind: "appliance",
			entity: e
		})}</div>` : ""}
        <div class="co-box-name ${A("medium")}">
          ${this._renderNameLink({
			kind: "appliance",
			entity: e
		}, e.name)}
          <span class="non-smart-badge ${k("dialog-field-note")}">Non-smart</span>
          ${B(e).kind === "co_socket" ? this._renderHaItems(e.appliance_id) : ""}
        </div>
        ${e.type ? x`<div class="co-box-model ${k("dialog-field-note")}">(${e.type})</div>` : ""}
      </div>
      ${n === null ? "" : x`<div class="co-box-plugged ${k("dialog-field-note")}">${n}</div>`}
    </div>`;
	}
	_renderLiveApplianceRows(e, t, n, r) {
		let i = n.socketsByAppliance.get(e.appliance_id) ?? [];
		return this._renderLiveDeviceRows({
			target: {
				kind: "appliance",
				entity: e
			},
			boxCellClass: "appliance-box-cell",
			deviceUnbound: !n.applianceIsFullyChained(e),
			lineCount: yl(n.socketsByAppliance, e),
			deviceChanges: r.appliance.get(e.appliance_id),
			deviceInfoBlock: this._renderApplianceBox(e, n),
			sockets: i.map((t) => ({
				sock: t,
				unbound: !n.applianceSocketIsFullyChained(e, t),
				changes: r.applianceSocket.get(t.appliance_socket_id),
				identity: this._renderApplianceSocketIdentity(t),
				linkButton: (e) => this._renderSocketEndLinkButton({
					kind: "appliance_socket",
					entity: t
				}, e, n, "before"),
				departing: this._renderApplianceSocketDepartingName(t, r, n)
			}))
		}, t, n);
	}
	_renderLiveRows(e, t, n, r) {
		let i = n.socketsByCo.get(e.co_id) ?? [];
		return this._renderLiveDeviceRows({
			target: {
				kind: "co",
				entity: e
			},
			boxCellClass: "",
			deviceUnbound: !n.coIsFullyChained(e),
			lineCount: vl(n.socketsByCo, e),
			deviceChanges: r.co.get(e.co_id),
			deviceInfoBlock: this._renderCoBox(e, n),
			sockets: i.map((t) => ({
				sock: t,
				unbound: !n.socketIsFullyChained(e, t),
				changes: r.coSocket.get(t.co_socket_id),
				identity: this._renderSocketIdentity(t),
				linkButton: (e) => this._renderSocketLinkButton(t, e, n, "before"),
				departing: this._renderDepartingName(t, r, n)
			}))
		}, t, n);
	}
	_renderLiveDeviceRows(e, t, n) {
		let r = [], i = x`<td
      rowspan="${e.lineCount}"
      class="connection-cell co-connection"
    >
      <span class="connection-leader before"></span>${this._renderLinkButton(e.target, n)}${e.deviceChanges ? this._renderPendingMarker(this._pendingMarkerText(e.deviceChanges, n)) : ""}
    </td>`, a = t();
		return e.sockets.length === 0 ? (r.push(x`
        <tr class="${e.deviceChanges ? "pending" : ""}">
          <td class="appl-cell"></td>
          <td class="connection-cell"></td>
          <td colspan="2" class="co-cell ${e.boxCellClass} co-box-left co-box-right co-box-top co-box-bottom ${e.deviceUnbound ? Z : ""}">
            ${e.deviceInfoBlock}
          </td>
          ${i}
          ${a}
        </tr>
      `), r) : (e.sockets.forEach((t, o) => {
			let s = t.sock.occupant_device_id !== null, { appliance: c, co: l, name: u } = Da(t.sock, n), d = o === 0, f = o === e.sockets.length - 1;
			r.push(x`
        <tr class="socket-row ${d && e.deviceChanges || t.changes ? "pending" : ""}">
          <td
            class="appl-cell ${s ? `plugged ${A("emphasis")}` : ""} ${t.unbound ? Z : ""}"
          >
            ${t.changes ? this._renderPendingMarker(this._pendingMarkerText(t.changes, n)) : ""}
            ${this._renderOccupantName(c, l, u)}${t.departing}
          </td>
          <td class="connection-cell socket-connection">
            ${t.linkButton(c)}<span class="connection-leader after"></span>
          </td>
          <td class="socket-cell ${e.boxCellClass} co-box-left ${d ? "co-box-top" : ""} ${f ? "co-box-bottom" : ""} ${t.unbound ? Z : ""}">
            <div class="entity-flank-content">
              ${t.identity}
            </div>
          </td>
          ${d ? x`<td
                  rowspan="${e.sockets.length}"
                  class="co-cell ${e.boxCellClass} co-box-right co-box-top co-box-bottom ${e.deviceUnbound ? Z : ""}"
                >
                  ${e.deviceInfoBlock}
                </td>` : ""}
          ${d ? i : ""}
          ${d ? a : ""}
        </tr>
      `);
		}), r);
	}
	_renderCopyRows(e, t, n) {
		let r = n();
		return t.map((n, i) => {
			let a = i === 0, o = i === t.length - 1;
			return x`
        <tr class="socket-row copy-row">
          <td class="appl-cell" inert></td>
          <td class="connection-cell socket-connection" inert>
            ${this._renderHostingMark()}<span class="connection-leader after"></span>
          </td>
          <td class="socket-cell co-box-left ${a ? "co-box-top" : ""} ${o ? "co-box-bottom" : ""}" inert>
            <div class="entity-flank-content">${n}</div>
          </td>
          ${a ? x`<td
                  rowspan="${t.length}"
                  class="co-cell copy-cell co-box-right co-box-top co-box-bottom"
                  inert
                >
                  <div class="co-alias ${A("medium")}">${e}</div>
                </td>` : ""}
          ${a ? x`<td rowspan="${t.length}" class="connection-cell co-connection" inert></td>` : ""}
          ${a ? r : ""}
        </tr>
      `;
		});
	}
	_renderDirectRow(e, t, n) {
		return x`
      <tr class="direct-row">
        <td class="appl-cell plugged">
          ${this._renderNameLink({
			kind: "appliance",
			entity: e
		}, e.name)}
        </td>
        <td class="connection-cell socket-connection">
          ${this._renderLinkButton({
			kind: "appliance",
			entity: e
		}, n, "before")}<span class="connection-leader after"></span>
        </td>
        <td colspan="2" class="direct-line-cell"><div class="direct-line"></div></td>
        <td class="connection-cell co-connection"><span class="connection-leader before"></span></td>
        ${t()}
      </tr>
    `;
	}
};
X([Ge({ attribute: !1 })], $.prototype, "hass", void 0), X([w()], $.prototype, "_state", void 0), X([w()], $.prototype, "_editSession", void 0), X([w()], $.prototype, "_debugMode", void 0), X([w()], $.prototype, "_build", void 0), X([w()], $.prototype, "_schemaVersion", void 0), X([w()], $.prototype, "_error", void 0), X([w()], $.prototype, "_loading", void 0), X([w()], $.prototype, "_socketRegion", void 0), X([w()], $.prototype, "_haItems", void 0), X([w()], $.prototype, "_mode", void 0), X([w()], $.prototype, "_themeOverride", void 0), X([w()], $.prototype, "_collapsedSections", void 0), X([w()], $.prototype, "_collapsedCardBandGroups", void 0), X([w()], $.prototype, "_layoutTier", void 0), X([w()], $.prototype, "_activeTab", void 0), X([w()], $.prototype, "_editing", void 0), X([w()], $.prototype, "_editingSocket", void 0), X([w()], $.prototype, "_linking", void 0), X([w()], $.prototype, "_linkRoomFilter", void 0), X([w()], $.prototype, "_linkCoFilter", void 0), X([w()], $.prototype, "_creating", void 0), X([w()], $.prototype, "_deleting", void 0), X([w()], $.prototype, "_flushConfirm", void 0), X([w()], $.prototype, "_commitConfirm", void 0), X([w()], $.prototype, "_settingsOpen", void 0), X([w()], $.prototype, "_aboutOpen", void 0), X([w()], $.prototype, "_creatingApplianceType", void 0), X([w()], $.prototype, "_manageApplianceTypesOpen", void 0), X([w()], $.prototype, "_menuOpen", void 0), X([w()], $.prototype, "_mainFilter", void 0), X([w()], $.prototype, "_filterOpen", void 0), X([w()], $.prototype, "_filterPos", void 0), X([w()], $.prototype, "_fromNames", void 0), X([w()], $.prototype, "_exporting", void 0), X([w()], $.prototype, "_wallBatch", void 0), X([w()], $.prototype, "_discovered", void 0), X([w()], $.prototype, "_haItemsApplianceId", void 0), X([T("dialog.edit-dialog")], $.prototype, "_dialogEl", void 0), X([T("dialog.socket-edit-dialog")], $.prototype, "_socketDialogEl", void 0), X([T("dialog.link-dialog")], $.prototype, "_linkDialogEl", void 0), X([T("dialog.create-dialog")], $.prototype, "_createDialogEl", void 0), X([T("dialog.delete-dialog")], $.prototype, "_deleteDialogEl", void 0), X([T("dialog.flush-dialog")], $.prototype, "_flushDialogEl", void 0), X([T("dialog.commit-dialog")], $.prototype, "_commitDialogEl", void 0), X([T("dialog.settings-dialog")], $.prototype, "_settingsDialogEl", void 0), X([T("dialog.about-dialog")], $.prototype, "_aboutDialogEl", void 0), X([T("dialog.create-appliance-type-dialog")], $.prototype, "_createApplianceTypeDialogEl", void 0), X([T("dialog.manage-appliance-types-dialog")], $.prototype, "_manageApplianceTypesDialogEl", void 0), X([T("dialog.ha-items-dialog")], $.prototype, "_haItemsDialogEl", void 0), X([T("dialog.from-names-dialog")], $.prototype, "_fromNamesDialogEl", void 0), X([T("dialog.export-dialog")], $.prototype, "_exportDialogEl", void 0), X([T("dialog.wall-batch-dialog")], $.prototype, "_wallBatchDialogEl", void 0), X([T("dialog.discovered-dialog")], $.prototype, "_discoveredDialogEl", void 0), X([T("input.main-filter-input")], $.prototype, "_mainFilterInputEl", void 0), X([T("button.main-filter-open")], $.prototype, "_mainFilterOpenEl", void 0), X([T("#main-filter")], $.prototype, "_mainFilterEl", void 0), X([T(".tooltip-popover")], $.prototype, "_popoverEl", void 0), X([T(".menu-btn")], $.prototype, "_menuBtnEl", void 0), $ = X([He("outlet-binder-panel")], $);
//#endregion
export { $ as OutletBinderPanel };
