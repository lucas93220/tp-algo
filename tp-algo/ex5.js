function ex5(nombre) {
    while (nombre >= 10) {
        let somme = 0;

        while (nombre > 0) {
            somme += nombre % 10;
            nombre = Math.floor(nombre / 10);
        }

        nombre = somme;
    }

    return nombre;
}

