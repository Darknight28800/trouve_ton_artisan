import { useEffect } from "react";
import Container from "../components/Container";

export default function LegalData() {

    useEffect(() => {
        document.title = "Trouve Ton Artisan - Données personnelles";

        const meta = document.querySelector("meta[name='description']");
        if (meta) {
            meta.setAttribute(
                "content",
                "Le projet de démonstration Trouve Ton Artisan ne collecte aucune donnée par ses formulaires."
            );
        }
    }, []);

    return (
        <Container className="legal-page">
            <h1>Données personnelles</h1>

            <p>
                Trouve Ton Artisan est un projet de démonstration. Le formulaire de contact
                <strong> n'envoie et n'enregistre rien</strong> : ce que vous y écrivez reste dans
                votre navigateur et disparaît quand vous quittez la page.
            </p>

            <h2>Hébergement</h2>
            <p>
                Comme tout hébergeur, Vercel traite des données techniques de connexion (adresse IP,
                date, page demandée) pour afficher et protéger le site.
            </p>

            <h2>Vos droits</h2>
            <p>
                Pour toute question ou pour exercer vos droits (accès, rectification, effacement),
                écrivez à <a href="mailto:david.antoina@kaylowsphere.com">david.antoina@kaylowsphere.com</a>.
                Vous pouvez aussi adresser une réclamation à la{" "}
                <a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer">CNIL</a>.
            </p>
        </Container>
    );
}
