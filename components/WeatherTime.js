class WeatherTime extends HTMLElement {
  data = {};

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.init();
  }

  get location() {
    return this.getAttribute("location") ?? "liberia+guanacaste";
  }

  get temperature() {
    return this.data?.temperature;
  }

  async init() {
    const url = `https://goweather.xyz/v2/weather/${this.location}`;
    const response = await fetch(url);
    setTimeout(async () => {
      this.data = await response.json();
      this.render();
    }, 2000);
  }

  connectedCallback() {
    this.render();
  }

  render() {
    const cityLabel = this.location.replace("+", " ");

    const content = !this.temperature
      ? `<span class="dot"></span>
         <span class="dot"></span>
         <span class="dot"></span>`
      : `<span class="temperature" part="temperature">${this.temperature}</span>
         <span class="description" part="description">${this.data.description ?? ""}</span>`;

    this.shadowRoot.setHTMLUnsafe(`
      <style>
        :host {
          display: block;
        }

        .card {
          background: var(--clr-weather);
          border-radius: var(--radius);
          padding: 1.25rem;
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 0.4rem;
          min-height: 110px;
        }

        .location {
          font-size: 0.7rem;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--clr-muted);
        }

        .temperature {
          font-size: 2rem;
          font-weight: 800;
          color: var(--clr-text);
          line-height: 1;
        }

        .description {
          font-size: 0.85rem;
          color: var(--clr-muted);
        }

        .dot {
          display: inline-block;
          width: 10px;
          height: 10px;
          background: var(--clr-muted);
          border-radius: 50%;
          margin-right: 4px;
          animation: bounce 0.8s infinite alternate;
        }

        .dot:nth-child(2) { animation-delay: 0.2s; }
        .dot:nth-child(3) { animation-delay: 0.4s; }

        @keyframes bounce {
          from { transform: translateY(-5px); opacity: 1; }
          to   { transform: translateY(0);    opacity: 0.4; }
        }
      </style>

      <div class="card" part="card">
        <span class="location" part="location">${cityLabel}</span>
        ${content}
      </div>
    `);
  }
}

customElements.define("weather-time", WeatherTime);