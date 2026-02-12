function ex1(tab, X) {
    let compteur = 0;

    for (let i = 0; i < tab.length; i++) {
        if (tab[i] === X) {
            compteur++;
        }
    }
    
    return compteur;
}
