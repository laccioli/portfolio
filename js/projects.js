/* =========================================================
   Dados do modal de projetos.
   A chave é o data-project do botão do card; título, descrição
   e tags vêm do próprio card.
     shots -> prints em assets/img/projetos, com miniatura de mesmo
              nome em assets/img/projetos/thumbs
     repo  -> repositório; sem ele, o modal aponta para o perfil
     site  -> endereço no ar, quando existir
   ========================================================= */
window.PROJECTS = {
  opspulse: {
    shots: ["opspulse-1.webp", "opspulse-2.webp"],
    repo: "https://github.com/laccioli/opspulse-agent"
  },
  disk: {
    shots: ["disk-1.webp", "disk-2.webp"],
    repo: "https://github.com/laccioli/disk-telemetry-monitor"
  },
  abaddon: {
    shots: ["abaddon-1.webp", "abaddon-2.webp"],
    repo: "https://github.com/laccioli/abaddon-bot",
    site: "https://abaddon.discloud.dev/"
  },
  kos: {
    shots: [
      "kos-1.webp", // apresentação
      "kos-2.webp", // ficha no modo claro
      "kos-3.webp", // ficha no modo escuro
      "kos-4.webp", // rolagem de dados e relações
      "kos-5.webp", // mesa
      "kos-6.webp", // escudo do mestre: início
      "kos-7.webp", // escudo do mestre: regras rápidas
      "kos-8.webp", // escudo do mestre: NPCs
      "kos-9.webp" // escudo do mestre: cenas
    ],
    repo: "https://github.com/laccioli/kidsonsheets",
    site: "https://kidsonsheets.discloud.dev/"
  },
  odr: {
    shots: ["odr-1.webp"],
    repo: "https://github.com/ordem-da-renascenca/odr-forge",
    site: "https://odrforge.discloud.dev/"
  },
  portfolio: {
    shots: ["portfolio-1.webp", "portfolio-2.webp"],
    repo: "https://github.com/laccioli/portfolio",
    site: "https://leonardoduailibi.com.br/"
  },
  net: { shots: [] },
  cam: { shots: [] }
};
