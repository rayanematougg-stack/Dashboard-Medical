// Mise à jour des chiffres sur la page d'accueil (simulation simple)
function mettreAJourIndicateurs() {
    // Générer des nombres aléatoires pour simuler des données
    let lits = Math.floor(Math.random() * (20 - 8 + 1)) + 8;
    let attente = Math.floor(Math.random() * (25 - 5 + 1)) + 5;
    let patients = Math.floor(Math.random() * (12 - 2 + 1)) + 2;
    let interventions = Math.floor(Math.random() * (45 - 25 + 1)) + 25;
    
    // Vérifier si les éléments existent sur la page avant de modifier
    if(document.getElementById('lits')) {
        document.getElementById('lits').innerHTML = lits;
    }
    if(document.getElementById('attente')) {
        document.getElementById('attente').innerHTML = attente;
    }
    if(document.getElementById('patients')) {
        document.getElementById('patients').innerHTML = patients;
    }
    if(document.getElementById('interventions')) {
        document.getElementById('interventions').innerHTML = interventions;
    }
}

// Formulaire de connexion
if(document.getElementById('loginForm')) {
    document.getElementById('loginForm').addEventListener('submit', function(e) {
        e.preventDefault();
        let email = document.getElementById('email').value;
        let password = document.getElementById('password').value;
        
        if(email === "" || password === "") {
            document.getElementById('message').innerHTML = "Veuillez remplir tous les champs";
            document.getElementById('message').style.color = "red";
        } else {
            document.getElementById('message').innerHTML = "Connexion réussie (simulation)";
            document.getElementById('message').style.color = "green";
        }
    });
}

// Formulaire d'inscription
if(document.getElementById('registerForm')) {
    document.getElementById('registerForm').addEventListener('submit', function(e) {
        e.preventDefault();
        let nom = document.getElementById('nom').value;
        let email = document.getElementById('email').value;
        let password = document.getElementById('password').value;
        let confirm = document.getElementById('confirm').value;
        
        if(nom === "" || email === "" || password === "" || confirm === "") {
            document.getElementById('message').innerHTML = "Veuillez remplir tous les champs";
            document.getElementById('message').style.color = "red";
        } else if(password !== confirm) {
            document.getElementById('message').innerHTML = "Les mots de passe ne correspondent pas";
            document.getElementById('message').style.color = "red";
        } else {
            document.getElementById('message').innerHTML = "Inscription réussie (simulation)";
            document.getElementById('message').style.color = "green";
        }
    });
}

// Lancer la mise à jour sur la page accueil
if(document.getElementById('lits')) {
    mettreAJourIndicateurs();
    setInterval(mettreAJourIndicateurs, 20000);
    // Charger les données modifiées par l'admin
function chargerDonneesAdministration() {
    // Charger les chiffres
    if(document.getElementById('lits')) {
        let lits = localStorage.getItem('lits');
        let attente = localStorage.getItem('attente');
        let patients = localStorage.getItem('patients');
        let interventions = localStorage.getItem('interventions');
        
        if(lits) document.getElementById('lits').innerHTML = lits;
        if(attente) document.getElementById('attente').innerHTML = attente;
        if(patients) document.getElementById('patients').innerHTML = patients;
        if(interventions) document.getElementById('interventions').innerHTML = interventions;
    }
    
    // Charger les alertes
    let alerte1 = localStorage.getItem('alerte1');
    let alerte2 = localStorage.getItem('alerte2');
    let alerte3 = localStorage.getItem('alerte3');
    
    if(alerte1 && document.querySelector('.alertes li:first-child')) {
        document.querySelector('.alertes li:first-child').innerHTML = alerte1;
    }
    if(alerte2 && document.querySelector('.alertes li:nth-child(2)')) {
        document.querySelector('.alertes li:nth-child(2)').innerHTML = alerte2;
    }
    if(alerte3 && document.querySelector('.alertes li:nth-child(3)')) {
        document.querySelector('.alertes li:nth-child(3)').innerHTML = alerte3;
    }
    
    // Charger les admissions
    let admissions = localStorage.getItem('admissions');
    if(admissions && document.getElementById('admissionsTable')) {
        admissions = JSON.parse(admissions);
        let tableBody = document.getElementById('admissionsTable');
        tableBody.innerHTML = '';
        
        admissions.forEach(adm => {
            let row = tableBody.insertRow();
            row.innerHTML = `<td>${adm.heure}</td><td>${adm.patient}</td><td>${adm.motif}</td>`;
        });
    }
    
    // Charger le planning (uniquement sur team.html)
    let planning = localStorage.getItem('planning');
    if(planning && document.querySelector('.planning-table')) {
        planning = JSON.parse(planning);
        // Mettre à jour le tableau du planning
    }
}

// Appeler la fonction au chargement de la page
chargerDonneesAdministration();
// Charger les modifications faites par l'admin
function chargerModificationsAdmin() {
    // Chiffres
    if(document.getElementById('lits')) {
        let lits = localStorage.getItem('lits');
        let attente = localStorage.getItem('attente');
        let patients = localStorage.getItem('patients');
        let interventions = localStorage.getItem('interventions');
        
        if(lits) document.getElementById('lits').innerHTML = lits;
        if(attente) document.getElementById('attente').innerHTML = attente;
        if(patients) document.getElementById('patients').innerHTML = patients;
        if(interventions) document.getElementById('interventions').innerHTML = interventions;
    }
    
    // Alertes
    let alerte1 = localStorage.getItem('alerte1');
    let alerte2 = localStorage.getItem('alerte2');
    let alerte3 = localStorage.getItem('alerte3');
    
    if(alerte1 && document.querySelector('.alertes li:first-child')) {
        document.querySelector('.alertes li:first-child').innerHTML = alerte1;
    }
    if(alerte2 && document.querySelector('.alertes li:nth-child(2)')) {
        document.querySelector('.alertes li:nth-child(2)').innerHTML = alerte2;
    }
    if(alerte3 && document.querySelector('.alertes li:nth-child(3)')) {
        document.querySelector('.alertes li:nth-child(3)').innerHTML = alerte3;
    }
    
    // Admissions
    let admissions = localStorage.getItem('admissions');
    if(admissions && document.getElementById('admissionsTable')) {
        admissions = JSON.parse(admissions);
        let tableBody = document.getElementById('admissionsTable');
        tableBody.innerHTML = '';
        admissions.forEach(adm => {
            let row = tableBody.insertRow();
            row.innerHTML = `<td>${adm.heure}</td><td>${adm.patient}</td><td>${adm.motif}</td>`;
        });
    }
    
    // Planning (sur team.html)
    let planning = localStorage.getItem('planning');
    if(planning && document.querySelector('.planning-table')) {
        planning = JSON.parse(planning);
        let jours = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi'];
        jours.forEach((jour, index) => {
            let cell = document.querySelector(`.planning-table tr:nth-child(${index+1}) td:last-child`);
            if(cell) cell.innerHTML = planning[jour];
        });
    }
}

// Exécuter au chargement
chargerModificationsAdmin();
}