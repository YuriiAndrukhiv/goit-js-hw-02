const findLongestWord = function (string) {
  let longestWord = '';
  const wordsOfArr = string.split(' ');

    for (let item = 0; item < wordsOfArr.length; item++) {
      if (wordsOfArr[item].length > longestWord.length) {
        longestWord = wordsOfArr[item];
      }
    }
//   for (const item of wordsOfArr) {
//     if (item.length > longestWord.length) {
//       longestWord = item;
//     }
//   }
  return longestWord;
};

console.log(findLongestWord('The quick brown fox jumped over the lazy dog')); // 'jumped'

console.log(findLongestWord('Google do a roll')); // 'Google'

console.log(findLongestWord('May the force be with you')); // 'force'
