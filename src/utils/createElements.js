// ======================== create element ========================
// use closure to create tag element
// variable element to create new tag element
// setInnerText : to create text
// setAttribute : to create attribute
// setClass : to create class
// setEvent : to create even listener

function createElement(tag) {
  const element = document.createElement(tag);

  // set inner text =========================>
  function setInnerText(text) {
    element.innerText = text;
  }
  // set inner text =========================>

  // set attribute =========================>
  function setAttribute(attribute, value) {
    element.setAttribute(attribute, value);
  }
  // set attribute =========================>

  // set class =========================>
  function setClass(className) {
    element.classList.add(className);
  }
  // set class =========================>

  // remove class =========================>
  function removeClass(className) {
    element.classList.remove(className);
  }
  // remove class =========================>

  // set event =========================>
  function setEvent(attribute, callback) {
    element.addEventListener(attribute, callback);
  }
  // set event =========================>

  return {
    element,
    setInnerText,
    setAttribute,
    setClass,
    setEvent,
    removeClass,
  };
}

export default createElement;
