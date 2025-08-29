<!-- ans 01 -->
Difference between getElementById, getElementsByClassName,and querySelector,querySelectorAll:

getElementById: returns single element
getElementsByClassName: retuns collection of elements with that class.
querySelector: retuns the first element that matches the CSS selector
querySelectorAll: returns all elements that match the selector.

<!-- ans 02 -->
To create: document.createElement('tag').innerText
To insert: appendChild

<!-- ans 03 -->
Event Bubbling is a mechanism where an event starts from the target element and bubbles up through its ancestors in the DOM tree.

<!-- ans 04 -->
Event Delegation is a technique where you attach a single event listener to a parent element instead of multiple child elements. Then, you check which child was the actual target inside the handler.

uses:

1.Reduces memory usage (fewer listeners)

2.Works for dynamically added elements

<!-- ans 05 -->
Difference between preventDefault() and stopPropagation()

preventDefault() prevents the default action of an element such as link navigation, form submission.
stopPropagation() stops the event from bubbling up or capturing down the DOM tree.