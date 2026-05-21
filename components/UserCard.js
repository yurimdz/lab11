class UserCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  connectedCallback() {
    const name   = this.getAttribute("name")   ?? "Usuario";
    const role   = this.getAttribute("data-role")   ?? "Miembro";
    const avatar = this.getAttribute("avatar") ?? name;

    this.shadowRoot.setHTMLUnsafe(`
      <style>
        :host {
          display: block;
        }

        .card {
          background: var(--clr-user-card);
          border-radius: var(--radius);
          padding: 1.25rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
          text-align: center;
        }

        .avatar {
          width: 56px;
          height: 56px;
          border-radius: 50%;
          object-fit: cover;
          background: #fff;
        }

        .name {
          font-weight: 700;
          font-size: 1rem;
          color: var(--clr-text);
        }

        .role {
          font-size: 0.75rem;
          color: var(--clr-muted);
        }

        .btn {
          margin-top: 0.5rem;
          font-family: inherit;
          font-size: 0.8rem;
          font-weight: 600;
          background: #fff;
          border: 1.5px solid var(--clr-text);
          border-radius: 0.5rem;
          padding: 0.35rem 1rem;
          cursor: pointer;
          color: var(--clr-text);
          transition: background 0.2s, color 0.2s;
        }

        .btn:hover {
          background: var(--clr-text);
          color: #fff;
        }
      </style>

      <div class="card" part="card">
        <img
          part="avatar"
          class="avatar"
          src="https://manz.dev/avatars/${avatar.toLowerCase()}.png"
          alt="${name}"
          onerror="this.src='https://api.dicebear.com/9.x/initials/svg?seed=${name}'"
        />
        <span class="name" part="name">${name}</span>
        <span class="role" part="role">${role}</span>
        <button class="btn" part="btn">Saludar</button>
      </div>
    `);

    // Único evento del proyecto
    this.shadowRoot.querySelector(".btn").addEventListener("click", () => {
      this.dispatchEvent(new CustomEvent("usercard:saludar", {
        bubbles: true,   // sube por el DOM
        composed: true,  // atraviesa el Shadow DOM
        detail: { message: "Sesión por expirar" }
      }));
    });
  }
}

customElements.define("user-card", UserCard);