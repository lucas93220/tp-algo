function ex7(chaine, n) {
    let nouvelle = "";

    for (let i = 0; i < chaine.length; i++) {
        if ((i + 1) % n === 0) {
            nouvelle += "0";
        } else {
            nouvelle += chaine[i];
        }
    }

    return nouvelle;
}