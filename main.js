document.getElementById('formulaire').addEventListener('submit', async function(e) {
    e.preventDefault();

    const nom = document.getElementById('nom').value.trim();
    const prenom = document.getElementById('prenom').value.trim();
    const age = parseInt(document.getElementById('age').value);

    const q1 = document.querySelector('input[name="q1"]:checked').value;
    const q2 = document.querySelector('input[name="q2"]:checked').value;
    const q3 = document.querySelector('input[name="q3"]:checked').value;
    const q4 = document.querySelector('input[name="q4"]:checked').value;
    const q5 = document.querySelector('input[name="q5"]:checked').value;

    const data = { nom, prenom, age, q1, q2, q3, q4, q5 };

    try {
        const response = await fetch('/calculer', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });

        const result = await response.json();

        document.getElementById('formulaire').style.display = 'none';
        
        const resultatDiv = document.getElementById('resultat');
        resultatDiv.innerHTML = `
            <h2>Résultat de l'inscription</h2>
            <p><strong>Merci, ${result.prenom} ${result.nom}.</strong></p>
            <p>Votre âge : <strong>${result.age} ans</strong></p>
            <p><strong>Montant estimé des mensualités : ${result.montant} €</strong></p>
            <p style="margin-top:20px; font-size:0.95em; color:#555;">
                Cette estimation s'appuie sur le questionnaire précédent, en attendant la vérification de votre dossier complet.
            </p>
            <button id="retour" onclick="location.reload()">Retour au formulaire</button>
        `;
        resultatDiv.style.display = 'block';

    } catch (error) {
        alert("Erreur : vérifie que le serveur tourne sur le port 8293");
        console.error(error);
    }
});