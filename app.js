
const matchs = [
        {   
            id: 1,
            equipe1: "FC GenV",
            equipe2: "OC Youssoufia",
            date: "15/03/2025",
            heure: "20:00",
            stade: "Stade Mohammed V",
            prix: { 
                tribune: 200,
                virage: 100, 
                pelouse: 50 
            } 
        },
        { id: 2, equipe1: "FC GenV", equipe2: "FC Bayern",
        date: "22/03/2025", heure: "18:00", stade: "Stade Mohammed V",
        prix: { tribune: 250, virage: 120, pelouse: 60 }
         },
        { id: 3, equipe1: "FC GenV", equipe2: "Madrid CF",
        date: "05/04/2025", heure: "21:00", stade: "Stade Mohammed V",
        prix: { tribune: 300, virage: 150, pelouse: 80 } 
}
];

const cards  = document.getElementById('cards-list');

matchs.forEach(match => {
    cards.innerHTML += `
        <div class="card border border-success w-25 p-3 m-2">
            <h5>${match.equipe1} vs ${match.equipe2}</h5>
            <p>${match.date} - ${match.heure}</p>
            <p>${match.stade}</p>
            <p>Tribune: ${match.prix.tribune} DH</p>
            <p>virage: ${match.prix.virage} DH</p>
            <p>pelouse: ${match.prix.pelouse} DH</p>
        </div>
    `;
});

