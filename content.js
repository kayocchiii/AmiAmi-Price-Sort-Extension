// ==UserScript==
// @name AmiAmi Price Sort
// @namespace https://github.com/kayocchiii
// @version 1.1
// @description Adds button to sort search results by price on AmiAmi
// @author kayocchiii
// @license MIT
// @match https://www.amiami.com/*
// @grant none
// @run-at document-idle
// ==/UserScript==

/**
 * price sorting functionality for amiami
 *
 * this code adds a sort button in the bottom right corner!
 * Now you can sort by lowest price :)
 * or highest if you're ballin like that lol
 *
 * Essentially this code finds the listing cards, and checks the price of each
 * it then tells your browser which order to display the itms in
 *
 * This code is pretty self explanatory... feel free to contribute!
 *
 * @author kayocchiii
 * @license MIT
 * @version 1.1
 */

//setup
(function () {
  //all listings contain gcode or scode in the link
  const PRODUCT_LINK = 'a[href*="gcode="], a[href*="scode="]';
  //string pattern matching for prices
  const PRICE_PAT = /([\d,]+)\s*(?:JPY|円)|¥\s*([\d,]+)/gi;
  //sold out items are shown last
  const NO_PRICE = Infinity;

  //sort modes!
  const BTN_TEXT = {
    original: "SORT BY PRICE",
    low2High: "PRICE: LOW > HIGH",
    high2Low: "PRICE: HIGH > LOW",
  };

  const NXT_MODE = {
    original: "low2High",
    low2High: "high2Low",
    high2Low: "original",
  };

  let current_mode = "original";

  //reading prices
  function getPrice(card) {
    const text = card.innerText || "";
    const prices = [];

    for (const match of text.matchAll(PRICE_PAT)) {
      const digits = (match[1] || match[2]).replaceAll(",", "");
      const price = parseInt(digits, 10);
      if (price > 0) {
        prices.push(price);
      }
    }
    return prices.length > 0 ? Math.min(...prices) : NO_PRICE;
  }

  function containsProdLink(element) {
    return element.querySelector(PRODUCT_LINK) !== null;
  }

  /**
   * traverses page from 1 link, through the page until a listing is reached
   * if parent has more than 2 listing cards then its a listing list
   */
  function findCard4Link(link) {
    let current = link;
    while (current.parentElement && current.parentElement !== document.body) {
      const parent = current.parentElement;
      const siblingsWithProducts = [...parent.children].filter(
        containsProdLink,
      );

      if (siblingsWithProducts.length >= 2) {
        return { list: parent, card: current };
      }
      current = parent;
    }
    return null;
  }

  //only orders main search results and ignores anything else
  function findResultsList() {
    const cardsPerList = new Map();
    for (const link of document.querySelectorAll(PRODUCT_LINK)) {
      const found = findCard4Link(link);
      if (!found) continue;
      if (!cardsPerList.has(found.list)) {
        cardsPerList.set(found.list, new Set());
      }
      cardsPerList.get(found.list).add(found.card);
    }

    let biggestList = null;
    let biggestCount = 0;
    for (const [list, cards] of cardsPerList) {
      if (cards.size > biggestCount) {
        biggestList = list;
        biggestCount = cards.size;
      }
    }
    return biggestList;
  }

  /**
   * determines card ordering
   * cards with no price are displayed at the end
   */
  function compareCards(a, b) {
    const aHasPrice = a.price !== NO_PRICE;
    const bHasPrice = b.price !== NO_PRICE;

    if (!aHasPrice && !bHasPrice) {
      return a.originalPosition - b.originalPosition;
    }
    if (!aHasPrice) {
      return 1;
    }
    if (!bHasPrice) {
      return -1;
    }

    const priceDiff =
      current_mode === "low2High" ? a.price - b.price : b.price - a.price;
    return priceDiff || a.originalPosition - b.originalPosition;
  }

  //sorts listing based on selected setting
  function sortListings() {
    const list = findResultsList();
    if (!list) {
      button.textContent = "No listings found!";
      return;
    }
    const cards = [...list.children];

    if (current_mode === "original") {
      cards.forEach((card) => (card.style.order = ""));
      return;
    }

    const layout = getComputedStyle(list).display;
    if (!layout.includes("flex") && !layout.includes("grid")) {
      list.style.display = "flex";
      list.style.flexWrap = "wrap";
    }

    const cardInfo = cards.map((card, index) => ({
      card,
      originalPosition: index,
      price: getPrice(card),
    }));

    cardInfo.sort(compareCards);

    cardInfo.forEach((info, newPosition) => {
      info.card.style.order = String(newPosition);
    });
  }

  //button code
  const button = document.createElement("button");
  button.textContent = BTN_TEXT[current_mode];

  Object.assign(button.style, {
    position: "fixed",
    bottom: "20px",
    right: "20px",
    zIndex: 99999,
    padding: "10px 16px",
    background: "orange",
    color: "#fff",
    border: "none",
    borderRadius: "2px",
    fontSize: "14px",
    fontWeight: "normal",
    cursor: "pointer",
  });

  //switch mode when clicked
  button.addEventListener("click", () => {
    current_mode = NXT_MODE[current_mode];
    button.textContent = BTN_TEXT[current_mode];
    sortListings();
  });

  document.body.appendChild(button);

  //ensures listings remain sorted after loading new results
  let waitTimer;
  const watcher = new MutationObserver(() => {
    if (current_mode === "original") {
      return;
    }
    clearTimeout(waitTimer);
    waitTimer = setTimeout(sortListings, 300);
  });

  watcher.observe(document.body, { childList: true, subtree: true });
})();
