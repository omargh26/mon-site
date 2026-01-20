function corrigerQuiz() {

    let score = 0;

    const bonnesReponses = {
        q1: "b",
        q2: "b",
        q3: "b",
        q4: "a",
        q5: "b"
    };

    for (let question in bonnesReponses) {
        const choix = document.querySelector(
            `input[name="${question}"]:checked`
        );

        if (choix && choix.value === bonnesReponses[question]) {
            score++;
        }
    }

    const resultat = document.getElementById("resultat");

    resultat.innerHTML = `
        <h3>Résultat</h3>
        <p>Votre score est : <strong>${score} / 5</strong></p>

        <p><strong>Bonnes réponses :</strong></p>
        <ul>
            <li>1. HTML → Langage de balisage</li>
            <li>2. CSS → Styliser les pages web</li>
            <li>3. JavaScript → Programmation côté client</li>
            <li>4. Angular → Framework frontend</li>
            <li>5. ASP.NET Core → Backend web</li>
        </ul>
    `;
}
