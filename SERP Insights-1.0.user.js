// ==UserScript==
// @name SERP Insights
// @namespace retail.mayank.enterprise
// @version 1.0
// @description Automates the evaluation of Amazon search results, delivering real-time insights into a brand’s share of voice by quantifying organic and sponsored placements on the first results page. It also captures critical product-level details including Title, price, in-stock status,ratings, number of reviews etc, providing comprehensive competitive intelligence
// @match https://www.amazon.com/*
// @match https://www.amazon.de/*
// @match https://www.amazon.co.uk/*
// @match https://www.amazon.fr/*
// @match https://www.amazon.es/*
// @match https://www.amazon.it/*
// @match https://www.amazon.ca/*
// @match https://www.amazon.com.mx/*
// @match https://www.amazon.in/*
// @match https://www.amazon.ae/*
// @match https://www.amazon.sa/*
// @match https://www.amazon.nl/*
// @match https://www.amazon.se/*
// @match https://www.amazon.sg/*
// @match https://www.amazon.com.tr/*
// @match https://www.amazon.co.za/*
// @match https://www.amazon.com.au/*
// @match https://www.amazon.com.be/*
// @match https://www.amazon.com.br/*
// @grant none
// ==/UserScript==

(function(){

const SCRIPT_URL =
"https://raw.githubusercontent.com/mynkagamzn/SERP-insights-tool/refs/heads/main/SERP-insights.js";

fetch(SCRIPT_URL + "?v=" + Date.now())
.then(r=>r.text())
.then(code=>{
    const script=document.createElement("script");
    script.textContent=code;
    document.documentElement.appendChild(script);
});

})();
