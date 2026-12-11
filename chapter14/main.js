// @ts-check

console.log("=====fuck===========");
/**
 * recursively navigate DOM, and visit all text nodes
 * @param {Node} node
 * @param {string} str - target string to search
 * @returns {boolean} - returns true if we find str node
 */
function talksAbout(node, str) {
  // node element type
  if (node.nodeType === Node.ELEMENT_NODE) {
    // go over each child of a node
    for (let child of node.childNodes) {
      // recursively search child.nodes
      if (talksAbout(child, str)) {
        //the first match found, return
        return true; //found
      }
      //if, not found, continue the next loop/child
    }
    // we searched all nodes, and found not match
    return false;
  } else if (node.nodeType === Node.TEXT_NODE) {
    // for text nodes, each recursive frame, searches for string here
    // .nodeValue , for textNode, holds the text
    const index = node.nodeValue?.indexOf(str);

    //  just a check for type checker
    if (index === null || index === undefined) return false;
    // -1 if found nothing
    if (index > -1) {
      console.log("found it");
      return true;
    }
    return false;
  }

  // other node types, eg: comment node
  return false;
}

const box = document.querySelector(".box");

// searching for text node , containing some string
// just a check, in case box is null
const res = box ? talksAbout(box, "chest") : "box not found";
console.log(res);

/**
 * helper for creating html nodes
 * @param {string} type - p, div, h1, span
 * @param {(Node | string)[]} children
 * @returns {Node}
 */
function elt(type, ...children) {
  const node = document.createElement(type);

  //children, can be a node or string(which we make textNode from)
  for (let child of children) {
    //append if not a string
    if (typeof child !== "string") {
      node.appendChild(child);
    } else {
      // make a text node from string
      node.appendChild(document.createTextNode(child));
    }
  }

  return node;
}

// creating a dom tree
document.body.appendChild(
  elt(
    "footer", //type
    "_", // text node
    elt("strong", "fuck boy"), // element node
    ",this is fucked up!",
    elt("em", "let's get laid"),
    ", 2000",
  ),
);
