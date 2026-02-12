function ex3(tab) {
    let max1 = -Infinity;
    let max2 = -Infinity;

    for (let i = 0; i < tab.length; i++) {
        let x = tab[i];

        if (x > max1) {
            max2 = max1;
            max1 = x;
        } else if (x > max2 && x !== max1) {
            max2 = x;
        }
    }

    return max2;
}
