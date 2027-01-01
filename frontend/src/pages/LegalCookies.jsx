import { useEffect } from "react";
import Container from "../components/Container";

export default function LegalCookies() {

    useEffect(() => {
        document.title = "Trouve Ton Artisan - Cookies";

        const meta = document.querySelector("meta[name='description']");
        if (meta) {
            meta.setAttribute(
                "content",
                "Le projet de démonstration Trouve Ton Artisan ne dépose aucun cookie."
            );
        }
    }, []);

    return (
        <Container className="legal-page">
            <h1>Cookies</h1>

            <p>
                Ce site de démonstration ne dépose <strong>aucun cookie</strong> de suivi, de mesure
                d'audience ou de publicité. C'est pourquoi aucun bandeau ne vous est présenté.
            </p>

            <h2>Une question ?</h2>
            <p>
                Écrivez à <a href="mailto:david.antoina@kaylowsphere.com">david.antoina@kaylowsphere.com</a>.
            </p>
        </Container>
    );
}
