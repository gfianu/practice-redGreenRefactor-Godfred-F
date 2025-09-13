// // Green Phase
// function countVowels(str){
//     if (typeof str !== "string"){
//         throw new TypeError("countVowels expects a string");
//     }
//     const vowels = ["a", "e", "i", "o", "u"];
//     let count = 0;
//     const lower = str.toLowerCase();
//     for (let i = 0; i < lower.length; i++){
//         if (vowels.includes(lower[i])){
//             count++;
//         }
//     }
//     return count;
// }

// module.exports = { countVowels };

// Refactor Phase
function countVowels(str){
    if (typeof str !== "string"){
        throw new TypeError("countVowels expects a string");
    }
    const VOWELS = new Set(["a", "e", "i", "o", "u"]);
    let count = 0;
    for (const ch of str.toLowerCase()){
        if (VOWELS.has(ch)) count++;  
    }
    return count;
}

module.exports = { countVowels };