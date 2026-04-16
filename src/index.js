"use strict";

const winnerRate = 5;
const looserRate = 11;

/**
 * @param {number} winnerRate - рахунок переможця
 * @param {number} looserRate - рахунок гравця що програв
 * @returns {number} - новий рахунок переможця
 */
function calcNewRate(winnerRate = 0, looserRate = 0){
    if(winnerRate < 0 || looserRate < 0
        || typeof(winnerRate) !== "number" || typeof(looserRate) !== "number"
        || Number.isNaN(winnerRate) || Number.isNaN(looserRate)) {
        return NaN;
    }

    if(winnerRate === 0) return looserRate
    if(looserRate === 0) return winnerRate;
    
    if(winnerRate >= looserRate){
        if(winnerRate - looserRate <= 2) return winnerRate + 2;
        if(winnerRate - looserRate < 20) return winnerRate + 1;
        return winnerRate;
    }

    return Math.round((winnerRate + (looserRate - winnerRate + 5) / 3) * 10) / 10;
}

console.log(calcNewRate(winnerRate, looserRate));

