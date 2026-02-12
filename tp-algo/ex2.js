function ex2(mot) {
    let inverse = "";

    for (let i = mot.length - 1; i >= 0; i--) {
        inverse += mot[i];
    }

    return mot === inverse;
}

