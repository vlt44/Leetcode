/**
 * @param {number[]} citations
 * @return {number}
 */
var hIndex = function(citations) {
    let n = citations.length;
    let buckets = new Array(n + 1).fill(0);
    let papers = 0;

    for (let num of citations) {
        buckets[Math.min(num, n)]++;
    }

    for (let h = n; h >= 0; h--) {
        papers += buckets[h];

        if (papers >= h) {
            return h;
        }
    }  
};
