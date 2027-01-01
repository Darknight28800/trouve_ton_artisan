// Données de la démonstration : tout est fictif (noms, notes, textes).
// Le site fonctionne ainsi sans serveur ni base de données.

const categories = [
    { id: 1, nom: "Alimentation" },
    { id: 2, nom: "Bâtiment" },
    { id: 3, nom: "Fabrication" },
    { id: 4, nom: "Services" },
];

const specialites = [
    { id: 1, nom: "Boucher", categorie_id: 1 },
    { id: 2, nom: "Boulanger", categorie_id: 1 },
    { id: 3, nom: "Chocolatier", categorie_id: 1 },
    { id: 4, nom: "Chauffagiste", categorie_id: 2 },
    { id: 5, nom: "Électricien", categorie_id: 2 },
    { id: 6, nom: "Menuisier", categorie_id: 2 },
    { id: 7, nom: "Plombier", categorie_id: 2 },
    { id: 8, nom: "Couturier", categorie_id: 3 },
    { id: 9, nom: "Ferronnier", categorie_id: 3 },
    { id: 10, nom: "Coiffeur", categorie_id: 4 },
    { id: 11, nom: "Fleuriste", categorie_id: 4 },
    { id: 12, nom: "Toiletteur", categorie_id: 4 },
];

const fiches = [
    { id: 1, nom: "Boucherie du Faux Filet", note: 4.5, ville: "Chartres", top: true, specialite_id: 1, description: "Viandes préparées sur place, plats du jour et conseils de cuisson." },
    { id: 2, nom: "Au Pain Imaginaire", note: 4.8, ville: "Dreux", top: true, specialite_id: 2, description: "Pains au levain, viennoiseries et commandes pour les fêtes." },
    { id: 3, nom: "Chocolaterie Cacao Fictif", note: 4.9, ville: "Chartres", top: false, specialite_id: 3, description: "Tablettes, ganaches et coffrets faits à la main." },
    { id: 4, nom: "Chauffage Exemple", note: 4.3, ville: "Nogent-le-Rotrou", top: false, specialite_id: 4, description: "Installation, entretien et dépannage de chaudières et de poêles." },
    { id: 5, nom: "Électricité Démo", note: 4.5, ville: "Lucé", top: true, specialite_id: 5, description: "Mise aux normes, tableaux électriques et éclairage." },
    { id: 6, nom: "Menuiserie du Modèle", note: 4.7, ville: "Vernouillet", top: false, specialite_id: 6, description: "Portes, fenêtres, escaliers et rangements sur mesure." },
    { id: 7, nom: "Plomberie Spécimen", note: 4.1, ville: "Châteaudun", top: false, specialite_id: 7, description: "Recherche de fuites, salles de bains et chauffe-eau." },
    { id: 8, nom: "Atelier Fil d'Essai", note: 4.4, ville: "Gallardon", top: false, specialite_id: 8, description: "Retouches, ourlets et créations sur mesure." },
    { id: 9, nom: "Ferronnerie Maquette", note: 4.6, ville: "Bonneval", top: false, specialite_id: 9, description: "Portails, garde-corps et rampes en acier." },
    { id: 10, nom: "Salon Coupe Témoin", note: 4.2, ville: "Voves", top: false, specialite_id: 10, description: "Coupes femme, homme et enfant, couleurs et coiffures de mariage." },
    { id: 11, nom: "Les Fleurs d'Illustration", note: 4.6, ville: "Auneau", top: false, specialite_id: 11, description: "Bouquets de saison, mariages et compositions sur commande." },
    { id: 12, nom: "Toilettage Patte Test", note: 4.5, ville: "Anet", top: false, specialite_id: 12, description: "Bain, coupe et soin pour chiens et chats." },
];

// Même forme que les réponses de l'API : chaque artisan contient sa
// spécialité, qui contient elle-même sa catégorie.
const artisans = fiches.map((fiche) => {
    const specialite = specialites.find((s) => s.id === fiche.specialite_id);
    const categorie = categories.find((c) => c.id === specialite.categorie_id);
    return { ...fiche, Specialite: { ...specialite, Categorie: categorie } };
});

// Renvoie les données correspondant à une adresse de l'API (undefined si inconnue).
function lire(chemin) {
    const [ressource, id, sousListe] = chemin.split("?")[0].split("/").filter(Boolean);

    if (ressource === "specialites") return specialites;

    if (ressource === "artisans") {
        if (!id) return artisans;
        if (id === "top") return artisans.filter((a) => a.top);
        return artisans.find((a) => a.id === Number(id));
    }

    if (ressource === "categories") {
        if (!id) return categories;
        if (sousListe === "artisans") {
            return artisans.filter((a) => a.Specialite.Categorie.id === Number(id));
        }
        return categories.find((c) => c.id === Number(id));
    }

    return undefined;
}

// Remplace l'envoi réseau d'axios : aucune donnée ne quitte le navigateur.
export async function demoAdapter(config) {
    const reponse = { status: 200, statusText: "OK", headers: {}, config, request: null };

    // Formulaire de contact : rien n'est envoyé ni enregistré.
    if (config.method === "post" && config.url === "/contact") {
        return { ...reponse, data: { demo: true } };
    }

    const data = config.method === "get" ? lire(config.url) : undefined;
    if (data === undefined) throw new Error("Indisponible dans la démonstration");
    return { ...reponse, data };
}
