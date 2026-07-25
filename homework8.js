const text = "Wonderful Joyful Happiness Time Task Apple";
   const pattern = /\b[^Aa\s]{6,}\b/g;
   const result = text.match(pattern);
   console.log(result);