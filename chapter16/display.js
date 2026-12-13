// @ts-check

/**
 * helper: create DOM elements
 * @param {string} name - element name, eg: div
 * @param {Record<string, string>} attrs - html attributes
 * @param {...(Node | string)} children - text or dom nodes
 */
function elt(name, attrs, ...children) {
  // create element
  const dom = document.createElement(name);

  //set attributes
  for (let attr of Object.keys(attrs)) {
    dom.setAttribute(attr, attrs[attr]);
  }

  // append children
  for (let child of children) {
    if (typeof child !== "string") {
      dom.appendChild(child);
    } else {
      // child is string, so make a text node
      const text = document.createTextNode(child);
      dom.appendChild(text);
    }
  }

  // elt(div, {}, elt(p, {}), elt(div, {}))
  //return the element, so we can nest elt calls
  return dom;
}

const div = elt(
  "div",
  { class: "game", style: "display: flex; gap: 4px;" },

  elt("p", { class: "para", style: "color: red;" }, "what is up"),
  elt(
    "div",
    { class: "msg", style: "background: lightblue;" },
    "shit goes down",
  ),
);
// document.body.appendChild(div);
console.log(div);
document.body.appendChild(div);

export {};
