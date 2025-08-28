### Answer the following questions clearly:

1. What is the difference between **getElementById, getElementsByClassName, and querySelector / querySelectorAll**?
2. How do you **create and insert a new element into the DOM**?
3. What is **Event Bubbling** and how does it work?
4. What is **Event Delegation** in JavaScript? Why is it useful?
5. What is the difference between **preventDefault() and stopPropagation()** methods?

---

### Answer-----
1. Selects a single element. use it (getElementById) & 
When multiple elements with the same class then use (getElementsByClassName) & 
Selects elements using any CSS selector. For example: id (#myId), class (.myClass), tag name (p), attribute ([href]), use (querySelector / querySelectorAll )

2.at first createElement ex: const newElement = document.createElement('div');
  then= inside newElement Use the innerHTML property and reference to the location where you want to  add the element. This is usually done using getElementById() or querySelector(). and it should be added as appendchild

3.Event bubbling is a mechanism in the DOM where an event, such as a mouse click, starts at the specific element it was triggered on and then propagates "up" through its parent elements. This propagation continues until it reaches the outermost ancestor, typically the document object. 
how does it work?
The event starts at the root of the DOM and travels down the DOM tree toward the element that was interacted with. Event listeners attached during this phase are executed first.

4.Event Delegation is where, instead of adding event listeners to each of many child elements separately, they are added to a single element in their parent. 
Why is it useful?
ans:Faster loading: The fewer the number of event listeners, the less page loading time and the faster the application works.Less DOM traversal: The browser doesn't have to track hundreds or thousands of listeners. This speeds up DOM (Document Object Model) updates.

5.preventDefault() => Prevents the default action that belongs to the event.Clicking on a link to go to a new page or submitting a form stops the page from refreshing.
stopPropagation() => When you want to instantiate an event from a parent-eliminated partner.When a child element is clicked, it prevents the parent element's event handler from being triggered.
