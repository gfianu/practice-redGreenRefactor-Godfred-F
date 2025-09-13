// Red Phase:
const { countVowels } = require('../countVowels.js');

describe( "The countVowels function", ()=> {
    //  Test case 1
    test("count vowels in a word in lowercase", ()=>{
        expect(countVowels("hello")).toBe(2);
    });
    // Positive test case 2
    test("returns 0 for an empty string", ()=>{
        expect(countVowels("")).toBe(0);
    });
    // Test case 3
    test("is case insensitive", ()=>{
        expect(countVowels("AEIOU")).toBe(5);
        expect(countVowels("Apple")).toBe(2);
    });
    // Test case 4
    test("returns 0 when there are no vowels", ()=>{
        expect(countVowels("rhythms")).toBe(0);
        expect(countVowels("Hymns")).toBe(0);
    });
    // Test case 5
    test("throws an error if input is not a string", ()=>{
        expect(()=> countVowels(123)).toThrow(TypeError);
        expect(()=> countVowels(null)).toThrow(TypeError);
        expect(()=> countVowels(undefined)).toThrow(TypeError);
    });
});