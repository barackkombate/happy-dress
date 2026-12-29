// Numéro WhatsApp de Happy Dress (format international sans + ni espaces)
const NUMERO_WHATSAPP = "22890759651";

// Liste des produits (tu pourras ajouter une vidéo en remplaçant image par video + type: "video")
const produits = [
  {
    id: 1,
    nom: "Robe / Ensemble Élégant",
    categorie: "habits",
    prix: 15000,
    description: "Coupe moderne et tissu confortable, idéal pour toutes occasions.",
    type: "image",
    media: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 2,
    nom: "Baskets Cuir Confort",
    categorie: "chaussures",
    prix: 22000,
    description: "Chaussures résistantes et tendance pour un usage quotidien.",
    type: "image",
    media: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 3,
    nom: "Veste Blazer Ajustée",
    categorie: "vestes",
    prix: 25000,
    description: "Veste élégante pour le bureau ou les sorties.",
    type: "image",
    media: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 4,
    nom: "Collier Doré Minimaliste",
    categorie: "colliers",
    prix: 7500,
    description: "Accessoire fin et lumineux pour sublimer votre tenue.",
    type: "image",
    media: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 5,
    nom: "Valise Cabine Rigide",
    categorie: "valises",
    prix: 35000,
    description: "Valise solide 4 roues, pratique pour vos voyages.",
    type: "image",
    media: "https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?auto=format&fit=crop&w=500&q=80"
  }
];

let panier = [];
let categorieActuelle = "tous";
let rechercheTexte = "";

const grilleProduits = document.getElementById("grilleProduits");
const boutonsFiltres = document.querySelectorAll(".bouton-filtre");
const barreRecherche = document.getElementById("barreRecherche");
const texteResultats = document.getElementById("texteResultats");

const voilePanier = document.getElementById("voilePanier");
const ouvrirPanier = document.getElementById("ouvrirPanier");
const fermerPanier = document.getElementById("fermerPanier");
const listePanier = document.getElementById("listePanier");
const montantTotal = document.getElementById("montantTotal");
const compteurPanier = document.getElementById("compteurPanier");
const boutonCommander = document.getElementById("boutonCommander");

// Formatage propre des prix en FCFA (ex: 15 000 FCFA)
function formaterPrix(montant) {
  return `${montant.toLocaleString("fr-FR")} FCFA`;
}

// Affichage des produits (compatible image et vidéo)
function afficherProduits() {
  grilleProduits.innerHTML = "";

  const produitsFiltres = produits.filter((prod) => {
    const correspondCategorie = categorieActuelle === "tous" || prod.categorie === categorieActuelle;
    const correspondRecherche =
      prod.nom.toLowerCase().includes(rechercheTexte.toLowerCase()) ||
      prod.description.toLowerCase().includes(rechercheTexte.toLowerCase());
    return correspondCategorie && correspondRecherche;
  });

  texteResultats.textContent = `${produitsFiltres.length} produit(s) trouvé(s)`;

  if (produitsFiltres.length === 0) {
    grilleProduits.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: var(--couleur-muted);">Aucun produit ne correspond à votre recherche.</p>`;
    return;
  }

  produitsFiltres.forEach((prod) => {
    const baliseMedia =
      prod.type === "video"
        ? `<video src="${prod.media}" class="produit-media" controls muted loop playsinline></video>`
        : `<img src="${prod.media}" alt="${prod.nom}" class="produit-media">`;

    const carte = document.createElement("article");
    carte.className = "carte-produit";
    carte.innerHTML = `
      ${baliseMedia}
      <div class="produit-infos">
        <span class="produit-tag">${prod.categorie}</span>
        <h3 class="produit-nom">${prod.nom}</h3>
        <p class="produit-desc">${prod.description}</p>
        <div class="produit-bas">
          <span class="produit-prix">${formaterPrix(prod.prix)}</span>
          <button class="bouton-ajouter" onclick="ajouterAuPanier(${prod.id})">Ajouter</button>
        </div>
      </div>
    `;
    grilleProduits.appendChild(carte);
  });
}

// Panier
window.ajouterAuPanier = function (id) {
  const prod = produits.find((p) => p.id === id);
  if (prod) {
    panier.push(prod);
    mettreAJourPanier();
    ouvrirPanier.style.transform = "scale(1.1)";
    setTimeout(() => (ouvrirPanier.style.transform = "scale(1)"), 200);
  }
};

window.retirerDuPanier = function (index) {
  panier.splice(index, 1);
  mettreAJourPanier();
};

function mettreAJourPanier() {
  compteurPanier.textContent = panier.length;

  if (panier.length === 0) {
    listePanier.innerHTML = `<p class="panier-vide">Votre panier est vide.</p>`;
    montantTotal.textContent = "0 FCFA";
    return;
  }

  listePanier.innerHTML = "";
  let total = 0;

  panier.forEach((prod, index) => {
    total += prod.prix;
    const article = document.createElement("div");
    article.className = "article-panier";
    article.innerHTML = `
      <div class="article-panier-infos">
        <h4>${prod.nom}</h4>
        <p>${formaterPrix(prod.prix)}</p>
      </div>
      <button class="bouton-retirer" onclick="retirerDuPanier(${index})">Retirer</button>
    `;
    listePanier.appendChild(article);
  });

  montantTotal.textContent = formaterPrix(total);
}

// Filtres et recherche
boutonsFiltres.forEach((bouton) => {
  bouton.addEventListener("click", () => {
    boutonsFiltres.forEach((b) => b.classList.remove("actif"));
    bouton.classList.add("actif");
    categorieActuelle = bouton.dataset.categorie;
    afficherProduits();
  });
});

barreRecherche.addEventListener("input", (e) => {
  rechercheTexte = e.target.value;
  afficherProduits();
});

// Ouverture / fermeture du panier
ouvrirPanier.addEventListener("click", () => voilePanier.classList.add("ouvert"));
fermerPanier.addEventListener("click", () => voilePanier.classList.remove("ouvert"));
voilePanier.addEventListener("click", (e) => {
  if (e.target === voilePanier) voilePanier.classList.remove("ouvert");
});

// Bouton Commander -> ouvre WhatsApp avec le récapitulatif prérempli
boutonCommander.addEventListener("click", () => {
  if (panier.length === 0) {
    alert("Votre panier est vide !");
    return;
  }

  let total = 0;
  let message = "Bonjour Happy Dress, je souhaite commander :\n";
  panier.forEach((prod, i) => {
    total += prod.prix;
    message += `${i + 1}. ${prod.nom} - ${formaterPrix(prod.prix)}\n`;
  });
  message += `\nTotal : ${formaterPrix(total)}`;

  const urlWhatsApp = `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(message)}`;
  window.open(urlWhatsApp, "_blank");
});

// Lancement initial
afficherProduits();
mettreAJourPanier();