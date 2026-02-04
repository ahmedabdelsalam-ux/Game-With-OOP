class GamesApp {
  constructor() {
    this.apiKey = "73025873a9msh9a28b60e9b0492dp188e90jsn2fbd9cc421ed";
    this.apiHost = "free-to-play-games-database.p.rapidapi.com";
    this.gamesRow = document.getElementById("gamesRow");
    this.detailsLayer = document.getElementById("detailsLayer");
    this.mainPage = document.getElementById("mainPage");
    this.loadingElement = document.getElementById("loading");

    this.init();
  }

  init() {
    this.setupNavigation();
    this.setupGameClickHandler();
    this.getGames();
  }

  setupNavigation() {
    document.querySelectorAll(".navbar-nav .nav-link").forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        const category = e.target.textContent.toLowerCase().trim();

        document
          .querySelectorAll(".navbar-nav .nav-link")
          .forEach((l) => l.classList.remove("active"));

        e.target.classList.add("active");
        this.getGames(category);
      });
    });
  }

  setupGameClickHandler() {
    this.gamesRow.addEventListener("click", (e) => {
      const card = e.target.closest(".card");
      if (!card) return;

      const gameId = card.dataset.id;
      this.getDetails(gameId);
    });
  }

  async getGames(category = "mmorpg") {
    this.showLoader();

    const url = `https://${this.apiHost}/api/games?category=${category}`;
    const options = {
      method: "GET",
      headers: {
        "x-rapidapi-key": this.apiKey,
        "x-rapidapi-host": this.apiHost,
      },
    };

    try {
      const response = await fetch(url, options);
      const games = await response.json();
      this.displayGames(games);
    } catch (error) {
      console.error("Error fetching games:", error);
    }

    this.hideLoader();
  }

  displayGames(games) {
    this.gamesRow.innerHTML = "";

    games.forEach((game) => {
      const card = this.createGameCard(game);
      this.gamesRow.innerHTML += card;
    });
  }

  createGameCard(game) {
    const shortDesc =
      game.short_description.length > 60
        ? game.short_description.substring(0, 60)
        : game.short_description;

    return `
      <div class="col-md-6 col-lg-3 mb-4">
        <div class="card h-100 bg-transparent text-white" data-id="${game.id}">
          <div class="card-body p-3">
            <figure>
              <img class="card-img-top object-fit-cover"
                   src="${game.thumbnail}" alt="${game.title}">
            </figure>
            <figcaption>
              <div class="hstack justify-content-between">
                <h3 class="h6 small">${game.title}</h3>
                <span class="badge text-bg-primary p-2">Free</span>
              </div>
              <p class="card-text small text-center opacity-50">
                ${shortDesc}
              </p>
            </figcaption>
          </div>
          <footer class="card-footer small hstack justify-content-between">
            <span class="badge badge-color">${game.genre}</span>
            <span class="badge badge-color">${game.platform}</span>
          </footer>
        </div>
      </div>
    `;
  }

  async getDetails(id) {
    this.showLoader();

    const url = `https://${this.apiHost}/api/game?id=${id}`;
    const options = {
      method: "GET",
      headers: {
        "x-rapidapi-key": this.apiKey,
        "x-rapidapi-host": this.apiHost,
      },
    };

    try {
      const response = await fetch(url, options);
      const result = await response.json();
      console.log(result);
      this.showDetailsLayer(result);
    } catch (error) {
      console.error("Error fetching details:", error);
    }

    this.hideLoader();
  }

  showDetailsLayer(game) {
    this.mainPage.style.display = "none";

    this.detailsLayer.innerHTML = `
      <button class="btn-close btn-close-white my-btn" id="btnClose"></button>

      <h2 class="mb-5">Details Game</h2>

      <div class="row g-4">
        <div class="col-md-5">
          <img src="${game.thumbnail}" class="img-fluid w-100 rounded">
        </div>

        <div class="col-md-7">
          <h3>Title: ${game.title}</h3>

          <p><strong>Category:</strong> 
            <span class="badge text-bg-info">${game.genre}</span>
          </p>

          <p><strong>Platform:</strong> 
            <span class="badge text-bg-info">${game.platform}</span>
          </p>

          <p><strong>Status:</strong> 
            <span class="badge text-bg-success">${game.status}</span>
          </p>

          <p class="mt-3">${game.description}</p>

          <a href="${game.game_url}" target="_blank" 
             class="btn btn-outline-warning mt-3">
             Show Game
          </a>
        </div>
      </div>
    `;

    this.detailsLayer.style.display = "block";

    document.getElementById("btnClose").onclick = () => {
      this.hideDetailsLayer();
    };
  }

  hideDetailsLayer() {
    this.detailsLayer.style.display = "none";
    this.mainPage.style.display = "block";
  }

  showLoader() {
    this.loadingElement.style.display = "flex";
  }

  hideLoader() {
    this.loadingElement.style.display = "none";
  }
}

// Initialize the app when DOM is ready
document.addEventListener("DOMContentLoaded", () => {
  new GamesApp();
});
