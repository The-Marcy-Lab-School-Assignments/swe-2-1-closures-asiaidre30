# Short Responses

For this short response assignment, aim to write a response with the following qualities (your instructor will give you feedback on these areas):
- [] Addresses all parts of the prompt
- [] Accurately uses relevant technical terminology
- [] Is free of grammar and spelling mistakes (double check with grammarly!)
- [] Uses markdown to enhance readability (preview in VS Code with Command/Control + Shift + V)
- [] Is easy to comprehend

For each prompt below, write your response in the space provided. Aim to answer each prompt in 2-5 concise sentences. Make sure to preview your markdown to check how it is rendered before submitting.

## Question 1

### Prompt 1

What are the core principles of encapsulation in object-oriented programming?

Encapsulation is the idea of keeping an object's data protected by only letting it be changed through specific methods.
It helps hide the internal details so the user cant mess with things they shouldn't.This makes the code easier to manage 
because everything is controlled through a clear interface. Overall, it keeps your data safe and your program more organized.



---

## Question 2

### Prompt 2

The code snippet below is an example of a **closure**.

```js
const multiplyNumsBy = (nums, multiplier) => {
  return nums.map((num) => num * multiplier);
};

const multiplesOfFive = multiplyNumsBy([1,2,3,4], 5); // [5, 10, 15, 20]
```

First, define what a **closure** is in your own words and then explain how this example includes a closure.

### Response 2

A closure is when an inner function is able to remember and use variables from the outer function had already finsihed running.
it basically like the inner function keeps a "Backpack" with it that holds onto the outer functions variables. In this example
the callback inside.map() is using the multiplier variable that was passed into multiplyNumsBy.Even though .map() runs later, it 
still remembers what multiplier is because of closure. Thats why each number gets multiplied by 5, the inner function is carrying 
multiplier in its "backpack"

---

## Question 3

### Prompt 3

Consider the code snippet below showing a factory function for creating animal objects. The `makeNoise` method is not working as intended:

```js
const makeAnimal = (name, species, sound) => {
  const animal = {
     name,
     species,
    makeNoise:() {
      console.log(`${this.name} the ${this.species} says ${sound}`)
    }
  }
  return animal;
}

const betty = makeAnimal('betty', 'cat', 'meow');
betty.makeNoise(); // undefined the undefined says meow

const bugs = makeAnimal('bugs', 'bunny', 'whatsup doc');
bugs.makeNoise(); // undefined the undefined says meow says whatsup doc
```

First, define the `this` keyword.

Then, explain why the `makeNoise` method is not working (why are `this.name` and `this.species` returning `undefined`?).

Finally, update the code snippet above to fix it.

### Response 3

`this` keyword means refering to the object thats calling the method.
The reason makeNoise wasnt working is because it was written as an arrow function, and arrow functions dont 
have their own this. so this.name and this.species came back as undefined.



