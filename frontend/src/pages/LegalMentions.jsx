import { useEffect } from "react";
import Container from "../components/Container";

export default function LegalMentions() {

    useEffect(() => {
        document.title = "Trouve Ton Artisan - Mentions légales";

        const meta = document.querySelector("meta[name='description']");
        if (meta) {
            meta.setAttribute(
                "content",
                "Mentions légales du projet de démonstration Trouve Ton Artisan."
            );
        }
    }, []);

    return (
        <Container className="legal-page">
            <h1>Mentions légales</h1>

            <p>
                Trouve Ton Artisan est un <strong>projet de démonstration</strong>. Ce n'est pas un
                service en activité : aucune mise en relation n'est proposée.
            </p>

            <h2>Éditeur du site</h2>
            <p>
                David ANTOINA, entrepreneur individuel (Kaylow Sphere)<br />
                SIRET : 10673178900017<br />
                Directeur de la publication : David ANTOINA<br />
                Contact : <a href="mailto:david.antoina@kaylowsphere.com">david.antoina@kaylowsphere.com</a><br />
                Informations complètes :{" "}
                <a href="https://kaylowsphere.com/mentions-legales">mentions légales de Kaylow Sphere</a>
            </p>

            <h2>Hébergement</h2>
            <p>
                Vercel Inc.<br />
                440 N Barranca Avenue #4133, Covina, CA 91723, États-Unis<br />
                <a href="https://vercel.com">vercel.com</a>
            </p>

            <h2>Contenu fictif</h2>
            <p>
                Les artisans, les notes et les descriptions sont inventés. Toute ressemblance avec
                une entreprise existante serait involontaire.
            </p>

            <h2>Propriété intellectuelle</h2>
            <p>
                Les textes, la mise en page et le code de ce site ne peuvent pas être reproduits
                sans l'accord de l'éditeur.
            </p>
        </Container>
    );
}
