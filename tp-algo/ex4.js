function ex4(nombre) {
    let somme = 0;

    while (nombre > 0) {
        somme += nombre % 10;
        nombre = Math.floor(nombre / 10);
    }

    return somme;
}