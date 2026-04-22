const cds = require('@sap/cds');

module.exports = cds.service.impl(async function () {

    const { CompatibilityHistory } = this.entities;

    const abjadMap = {
        a:1, b:2, j:3, d:4, h:5, w:6, z:7, t:9,
        y:10, k:20, l:30, m:40, n:50, s:60,
        f:80, q:100, r:200
    };

    function normalize(name) {
        return name.toLowerCase().replace(/[^a-z]/g, '');
    }

    function getValue(name) {
        let total = 0;
        const n = normalize(name);

        for (let char of n) {
            total += abjadMap[char] || 0;
        }

        return total;
    }

    function reduce(num) {
        while (num > 9) {
            num = num.toString().split('').reduce((a,b)=>a+ +b,0);
        }
        return num;
    }

    function calculatePercentage(m, f) {
        const diff = Math.abs(m - f);
        return Math.max(50, 100 - diff * 5);
    }

    this.on('checkCompatibility', async (req) => {

        const { maleName, femaleName } = req.data;

        if (!maleName || !femaleName) {
            req.error(400, "Both names are required");
        }

        const maleVal = getValue(maleName);
        const femaleVal = getValue(femaleName);

        const mReduced = reduce(maleVal);
        const fReduced = reduce(femaleVal);

        const percentage = calculatePercentage(mReduced, fReduced);

        let verdict = "Average";
        if (percentage >= 85) verdict = "Excellent";
        else if (percentage >= 75) verdict = "Good";
        else if (percentage >= 65) verdict = "Moderate";

        // Save to DB
        await INSERT.into(CompatibilityHistory).entries({
            ID: cds.utils.uuid(),
            maleName,
            femaleName,
            maleValue: maleVal,
            femaleValue: femaleVal,
            percentage,
            verdict
        });

        return {
            maleValue: maleVal,
            femaleValue: femaleVal,
            percentage,
            verdict
        };
    });
});