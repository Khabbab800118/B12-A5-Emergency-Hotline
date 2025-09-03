1.What is the difference between getElementById, getElementsByClassName, and querySelector / querySelectorAll?
Ans: getElementById only selects individual item with it's unique id name.
getElementsByClassName can select multiple items with it's common class name.
querySelector selects the first item that matches a css selector.
querySelectorsAll selects all the items that matches a css selector.

2.How do you create and insert a new element into the DOM?
Ans: i create a new element using const,document.getElementById('id') or document.getElementsByClassName('Class name').Then,i add content or attribues by new const.innertext or new const.innerText.Then,i append new added const using document.first const.appendChild(new const).

3.What is Event Bubbling and how does it work?
Ans: Event bubbling is a down to upward going mechanism.When event is triggered event first deals with target element and after that goes upward(parent,parents parent and so on).

4.What is Event Delegation in JavaScript? Why is it useful?
Ans: Event Delegation is a design pattern which uses even bubbling to get the work done.
By event delegation we can add one single event listener for all child of parent.It is more compact process.Which is why it is useful.

5.What is the difference between preventDefault() and stopPropagation() methods?
preventDefault() stops the browser default action of event.
stopPropagation() stops the event from triggering parents or prevents bubbling.