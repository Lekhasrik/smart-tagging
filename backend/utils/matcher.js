// function matchTags(products, tags) {
//   const result = [];

//   products.forEach(product => {
//     const lowerProduct = product.toLowerCase();
//     let matched = [];

//     tags.forEach(tag => {
//       if (lowerProduct.includes(tag.toLowerCase())) {
//         matched.push(tag);
//       }
//     });

//     if (matched.length > 0) {
//       result.push({ product, tags: [...new Set(matched)] });
//     }
//   });

//   return result;
// }

// module.exports = matchTags;

const natural = require("natural");
const TfIdf = natural.TfIdf;
const tokenizer = new natural.WordTokenizer();

const synonyms = {
  shoe: "shoes",
  footwear: "shoes",
  mobile: "phone",
  cellphone: "phone"
};

function normalizeWord(word) {
  return synonyms[word] || word;
}

function matchTags(products, tags) {
  const results = [];

  products.forEach((product) => {
    const tfidf = new TfIdf();

    const normalizedProduct = tokenizer
      .tokenize(product.toLowerCase())
      .map(normalizeWord)
      .join(" ");

    tfidf.addDocument(normalizedProduct);

    let matchedTags = [];

    tags.forEach((tag) => {
      const normalizedTag = normalizeWord(tag.toLowerCase());

      const score = tfidf.tfidf(normalizedTag, 0);

      if (score > 0) {
        matchedTags.push({ tag, score });
      }
    });

    if (matchedTags.length > 0) {
      matchedTags.sort((a, b) => b.score - a.score);

      results.push({
        product,
        tags: [...new Set(matchedTags.map((t) => t.tag))]
      });
    }
  });

  return results;
}

module.exports = matchTags;