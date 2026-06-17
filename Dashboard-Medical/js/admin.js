// Vérifier si l'utilisateur est connecté
if(document.getElementById('adminLoginForm')) {
    document.getElementById('adminLoginForm').addEventListener('submit', function(e) {
        e.preventDefault();
        let password = document.getElementById('adminPassword').value;
        
        if(password === "admin123") {
            localStorage.setItem('adminConnected', 'true');
            window.location.href = "admin.html";
        } else {
            document.getElementById('message').innerHTML = "Mot de passe incorrect";
            document.getElementById('message').style.color = "red";
        }
    });
}

// Page admin - vérifier connexion
if(document.getElementById('modifyKPIs')) {
    // Vérifier si connecté
    if(localStorage.getItem('adminConnected') !== 'true') {
        window.location.href = "login-admin.html";
    }
    
    // Charger les données existantes
    function chargerDonnees() {
        let lits = localStorage.getItem('lits');
        let attente = localStorage.getItem('attente');
        let patients = localStorage.getItem('patients');
        let interventions = localStorage.getItem('interventions');
        let alerte1 = localStorage.getItem('alerte1');
        let alerte2 = localStorage.getItem('alerte2');
        let alerte3 = localStorage.getItem('alerte3');
        let planning = localStorage.getItem('planning');
        
        if(lits) document.getElementById('adminLits').value = lits;
        if(attente) document.getElementById('adminAttente').value = attente;
        if(patients) document.getElementById('adminPatients').value = patients;
        if(interventions) document.getElementById('adminInterventions').value = interventions;
        if(alerte1) document.getElementById('adminAlerte1').value = alerte1;
        if(alerte2) document.getElementById('adminAlerte2').value = alerte2;
        if(alerte3) document.getElementById('adminAlerte3').value = alerte3;
        
        if(planning) {
            planning = JSON.parse(planning);
            if(planning.lundi) document.getElementById('adminLundi').value = planning.lundi;
            if(planning.mardi) document.getElementById('adminMardi').value = planning.mardi;
            if(planning.mercredi) document.getElementById('adminMercredi').value = planning.mercredi;
            if(planning.jeudi) document.getElementById('adminJeudi').value = planning.jeudi;
            if(planning.vendredi) document.getElementById('adminVendredi').value = planning.vendredi;
        } else {
            document.getElementById('adminLundi').value = "Dr. Ahmed Benali";
            document.getElementById('adminMardi').value = "Dr. Fatima Zahra";
            document.getElementById('adminMercredi').value = "Dr. Youssef El Fassi";
            document.getElementById('adminJeudi').value = "Dr. Fatima Zahra";
            document.getElementById('adminVendredi').value = "Dr. Ahmed Benali";
        }
    }
    
    chargerDonnees();
    
    // Enregistrer les chiffres
    document.getElementById('modifyKPIs').addEventListener('submit', function(e) {
        e.preventDefault();
        localStorage.setItem('lits', document.getElementById('adminLits').value);
        localStorage.setItem('attente', document.getElementById('adminAttente').value);
        localStorage.setItem('patients', document.getElementById('adminPatients').value);
        localStorage.setItem('interventions', document.getElementById('adminInterventions').value);
        document.getElementById('adminMessage').innerHTML = "✅ Chiffres enregistrés !";
        document.getElementById('adminMessage').style.color = "green";
        setTimeout(() => document.getElementById('adminMessage').innerHTML = "", 2000);
    });
    
    // Enregistrer les alertes
    document.getElementById('modifyAlerts').addEventListener('submit', function(e) {
        e.preventDefault();
        localStorage.setItem('alerte1', document.getElementById('adminAlerte1').value);
        localStorage.setItem('alerte2', document.getElementById('adminAlerte2').value);
        localStorage.setItem('alerte3', document.getElementById('adminAlerte3').value);
        document.getElementById('adminMessage').innerHTML = "✅ Alertes enregistrées !";
        document.getElementById('adminMessage').style.color = "green";
        setTimeout(() => document.getElementById('adminMessage').innerHTML = "", 2000);
    });
    
    // Ajouter admission
    document.getElementById('addAdmissionForm').addEventListener('submit', function(e) {
        e.preventDefault();
        let heure = document.getElementById('adminHeure').value;
        let patient = document.getElementById('adminPatient').value;
        let motif = document.getElementById('adminMotif').value;
        
        if(heure && patient && motif) {
            let admissions = localStorage.getItem('admissions');
            admissions = admissions ? JSON.parse(admissions) : [];
            admissions.unshift({heure, patient, motif});
            if(admissions.length > 5) admissions.pop();
            localStorage.setItem('admissions', JSON.stringify(admissions));
            
            document.getElementById('adminMessage').innerHTML = "✅ Admission ajoutée !";
            document.getElementById('adminMessage').style.color = "green";
            document.getElementById('adminHeure').value = "";
            document.getElementById('adminPatient').value = "";
            document.getElementById('adminMotif').value = "";
            setTimeout(() => document.getElementById('adminMessage').innerHTML = "", 2000);
        } else {
            document.getElementById('adminMessage').innerHTML = "❌ Remplissez tous les champs";
            document.getElementById('adminMessage').style.color = "red";
        }
    });
    
    // Enregistrer planning
    document.getElementById('modifyPlanning').addEventListener('submit', function(e) {
        e.preventDefault();
        let planning = {
            lundi: document.getElementById('adminLundi').value,
            mardi: document.getElementById('adminMardi').value,
            mercredi: document.getElementById('adminMercredi').value,
            jeudi: document.getElementById('adminJeudi').value,
            vendredi: document.getElementById('adminVendredi').value
        };
        localStorage.setItem('planning', JSON.stringify(planning));
        document.getElementById('adminMessage').innerHTML = "✅ Planning enregistré !";
        document.getElementById('adminMessage').style.color = "green";
        setTimeout(() => document.getElementById('adminMessage').innerHTML = "", 2000);
    });
}

// Déconnexion - dans la page admin, le lien "Déconnexion" vide le localStorage
if(window.location.pathname.includes('admin.html')) {
    let deconnexion = document.querySelector('a[href="login-admin.html"]');
    if(deconnexion) {
        deconnexion.addEventListener('click', function() {
            localStorage.removeItem('adminConnected');
        });
    }
}