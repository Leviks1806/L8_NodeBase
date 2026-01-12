function sortStringsIgnoreSpaces(strings) {
    if (!Array.isArray(strings)) {
        throw new Error('Входные данные должны быть массивом строк');
    }

    return strings
        .map(str => String(str))
        .sort((a, b) => {
            const aWithoutSpaces = a.replace(/\s+/g, '');
            const bWithoutSpaces = b.replace(/\s+/g, '');
            return aWithoutSpaces.localeCompare(bWithoutSpaces);
        });
}

function sortStringsIgnoreSpacesAndCase(strings) {
    if (!Array.isArray(strings)) {
        throw new Error('Входные данные должны быть массивом строк');
    }

    return strings
        .map(str => String(str))
        .sort((a, b) => {
            const aClean = a.replace(/\s+/g, '').toLowerCase();
            const bClean = b.replace(/\s+/g, '').toLowerCase();
            return aClean.localeCompare(bClean);
        });
}

function sortByProperty(array, property, ignoreSpaces = true) {
    if (!Array.isArray(array)) {
        throw new Error('Входные данные должны быть массивом объектов');
    }

    return array.sort((a, b) => {
        let valueA = a[property] || '';
        let valueB = b[property] || '';

        valueA = String(valueA);
        valueB = String(valueB);

        if (ignoreSpaces) {
            valueA = valueA.replace(/\s+/g, '');
            valueB = valueB.replace(/\s+/g, '');
        }

        return valueA.localeCompare(valueB);
    });
}

module.exports = {
    sortStringsIgnoreSpaces,
    sortStringsIgnoreSpacesAndCase,
    sortByProperty
};