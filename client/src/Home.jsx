import { useEffect, useState } from 'react';
import axios from 'axios';

function Home() {
    const [profileMessage, setProfileMessage] = useState("");

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                // 1. Récupérer le badge du localStorage
                const token = localStorage.getItem('token');
                console.log("Token récupéré du localStorage:", token);

                // 2. L'envoyer dans les headers de la requête GET
                const response = await axios.get('http://localhost:8000/api/profile', {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                // 3. Stocker le message de réussite ("Welcome to your profile!")
                setProfileMessage(response.data.message);
            } catch (error) {
                console.error("Erreur lors de la récupération du profil:", error);
                setProfileMessage("Accès refusé : " + (error.response?.data?.message || "Erreur"));
            }
        };

        fetchProfile();
    } , []);

    return (
        <div>
            <h1>Page d'accueil protégée</h1>
            <p>{profileMessage}</p>
        </div>
    );
}

export default Home;