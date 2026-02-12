function ex6(n, m) {
    if (!Number.isInteger(n) || !Number.isInteger(m) || n <= 0 || m <= 0) {
        return "Non.";
    }

    let tab = [];

    for (let i = 0; i < n; i++) {
        let ligne = [];

        for (let j = 0; j < m; j++) {
            ligne.push(0);
        }

        tab.push(ligne);
    }

    return tab;
}

