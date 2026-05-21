class UserDashboard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  connectedCallback() {
    this.shadowRoot.setHTMLUnsafe(`
      <style>
        :host {
          display: block;
          width: min(660px, 100%);
        }

        .dashboard {
          background: var(--clr-dashboard);
          border-radius: calc(var(--radius) * 1.5);
          padding: 1.5rem;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
        }

        ::slotted(warning-badge) {
          grid-column: 1 / -1;
        }
      </style>

      <div class="dashboard" part="dashboard">
        <slot></slot>
      </div>
    `);

    // Escucha el evento de user-card y se lo pasa a warning-badge
    this.addEventListener("usercard:saludar", (e) => {
      const badge = this.querySelector("warning-badge");
      if (badge) badge.setAttribute("message", e.detail.message);
    });
  }
}

customElements.define("user-dashboard", UserDashboard);