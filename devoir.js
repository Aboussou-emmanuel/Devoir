// ==========================================
// PROBLEME 1 : SOMME DES ÉLÉMENTS DISTINCTS
// ==========================================

// 1. Initialisation des tableaux de l'exercice
const ensemble1 = [3, 1, 7, 9];
const ensemble2 = [2, 4, 1, 9, 3];

function solutionProbleme1(set1, set2) {
    let somme = 0;

    // Comparaison du premier ensemble par rapport au deuxième
    for (let i = 0; i < set1.length; i++) {
        let trouve = false;
        for (let j = 0; j < set2.length; j++) {
            if (set1[i] === set2[j]) {
                trouve = true;
                break;
            }
        }
        if (!trouve) somme += set1[i];
    }

    // Comparaison du deuxième ensemble par rapport au premier
    for (let i = 0; i < set2.length; i++) {
        let trouve = false;
        for (let j = 0; j < set1.length; j++) {
            if (set2[i] === set1[j]) {
                trouve = true;
                break;
            }
        }
        if (!trouve) somme += set2[i];
    }
    return somme;
}

// Affichage du résultat 1
console.log("--- RÉSULTAT PROBLÈME 1 ---");
console.log("Somme des éléments distincts :", solutionProbleme1(ensemble1, ensemble2));
console.log("---------------------------\n");


// ==========================================
// PROBLEME 2 : PRODUIT SCALAIRE
// ==========================================

// 1. Tableaux de vecteurs pour le test
const pairesDeVecteurs = [
    { v1: [3, 1], v2: [-1, 3] }, // Orthogonal
    { v1: [1, 2, 3], v2: [4, 5, 6] } // Non orthogonal
];

// Procédure dot_product (avec simulation de passage par référence via un objet)
function dot_product(v1, v2, output) {
    output.ps = 0;
    for (let i = 0; i < v1.length; i++) {
        output.ps += v1[i] * v2[i];
    }
}

// Algorithme principal de vérification
console.log("--- RÉSULTAT PROBLÈME 2 ---");

pairesDeVecteurs.forEach((paire, index) => {
    let resultat = { ps: 0 };
    dot_product(paire.v1, paire.v2, resultat);

    if (resultat.ps === 0) {
        console.log(`Paire ${index + 1} : Les vecteurs sont orthogonaux.`);
    } else {
        console.log(`Paire ${index + 1} : Non orthogonaux (PS = ${resultat.ps})`);
    }
});
console.log("---------------------------");