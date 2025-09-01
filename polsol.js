const fs = require("fs");

// Convert string in any base (up to 36) to BigInt
function fromBaseBig(base, value) {
    let result = 0n;
    const b = BigInt(base);

    for (let i = 0; i < value.length; i++) {
        let digit = value[i].toLowerCase();

        let n;
        if (digit >= '0' && digit <= '9') {
            n = BigInt(digit.charCodeAt(0) - '0'.charCodeAt(0));
        } else {
            // for letters a-z
            n = BigInt(digit.charCodeAt(0) - 'a'.charCodeAt(0) + 10);
        }

        result = result * b + n;
    }

    return result;
}

function constantTerm(fileName) {
    // Read JSON file
    let rawData = fs.readFileSync(fileName);
    let jsonData = JSON.parse(rawData);

    const { k } = jsonData.keys;

    // Convert roots into decimals (BigInt)
    let roots = [];
    for (let key in jsonData) {
        if (key === "keys") continue;
        let base = parseInt(jsonData[key].base);
        let value = jsonData[key].value;
        roots.push(fromBaseBig(base, value));
    }

    // Pick first k roots
    roots = roots.slice(0, k);

    // Compute constant term: c = (-1)^k * product of roots
    let c = 1n;
    for (let r of roots) {
        c *= r;
    }
    if (k % 2 === 1) c = -c;

    console.log("Roots used (decimal):", roots.map(r => r.toString()));
    console.log("Constant term (c):", c.toString());
}

// Run: node constantOnlyBigInt.js test2.json
const fileName = process.argv[2];
if (!fileName) {
    console.error("Usage: node constantOnlyBigInt.js <input.json>");
    process.exit(1);
}

constantTerm(fileName);
