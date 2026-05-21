class WarningBadge extends HTMLElement {
  static get observedAttributes() {
    return ["message", "pulsing"];
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  // Si tiene el atributo message lo usa, si no usa el textContent del HTML
  get message() {
    return this.getAttribute("message") ?? this.textContent.trim();
  }

  attributeChangedCallback(name, old, now) {
    if (old !== now) this.render();
  }

  connectedCallback() {
    this.render();
  }

  render() {
    this.shadowRoot.setHTMLUnsafe(`
      <style>
        :host {
          display: block;
        }

        .badge {
          background: var(--clr-warning);
          border-radius: var(--radius);
          padding: 1rem 1.25rem;
          font-size: 0.9rem;
          color: var(--clr-text);
          text-align: center;
        }

        :host([pulsing]) .badge {
          animation: pulse 1.5s ease-in-out infinite;
        }

        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0.5; }
        }
      </style>

      <div class="badge" part="badge">
        ${this.message}
      </div>
    `);
  }
}

customElements.define("warning-badge", WarningBadge);