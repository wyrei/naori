### Week 1 - Data Structures and Modern Operators

### data

```javascript
const restaurant = {
  //...other properties
  starterMenu: ["Focaccia", "Bruschetta", "Garlic Bread", "Caprese Salad"],
  mainMenu: ["Pizza", "Pasta", "Risotto"],
  openingHours: {
    thu: {
      open: 12,
      close: 22,
    },
    fri: {
      open: 11,
      close: 23,
    },
    sat: {
      open: 0, // Open 24 hours
      close: 24,
    },
  },
};
```

### Destructuring

- **What it does**: helps unpacks values from arrays, objects or any iterables
- Default values, renaming, nested:
  - if such property _doesnt exist_ (menuDefault) in the restaurant object, it'll automatically default to the _default value_.

    ```javascript
    const { menuDefault = [], starterMenu: starters = [] } = restaurant;
    ```

  - for _nested_ with _renaming_

    ```javascript
    const {
      sat: st,
      fri: { open: o, close: c }, // 11, 23
    } = openingHours;
    ```

- Example:
  - Directly destructure in the arguments

  ```javascript
    orderDelivery: function ({
        starterIndex, mainIndex = 0, time = "20:00", address,
    }) {
        console.log(
            `Order received! ${this.starterMenu[starterIndex]} and ${this.mainMenu[mainIndex]}
            will be delivered to ${address} at ${time}`,
        );
    }
  ```

### Spread vs Rest

- Spread (where it appears, what it does): Spread works on all iterables but not objects. It appears on the RIGHT side of the assignment operator (=)
  ```javascript

  ```
- Rest (where it appears, what it does):
- How to tell them apart:
