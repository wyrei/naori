1. Using destructuring, get category as a variable named type, and note with a default of 'none'.

   ```typescript
   const expense = { amount: 250, category: "Food" };
   ```

   Answer:

   ```typescript
   const { category: type, note = "none" } = expense;
   ```

2. What are a, c and rest?

   ```typescript
   const [a, , c = 10, ...rest] = [1, 2, undefined, 4, 5];
   ```

   Answer:
   a - a is 1
   c is 10
   rest is [4, 5]

3. Spread and rest both use .... How do you tell which one you're looking at?
   - rest is at the last and at the RIGHT side of the operator while the spread can be on the first (e.g. ...fruits, exact_name_of_the_variable)

4. What does this print, and why?

   ```typescript
   const x = { n: 1, tags: ["a"] };
   const y = { ...x };
   y.n = 2;
   y.tags.push("b");
   console.log(x.n, x.tags);
   ```

   Answer: 1, ["a"]

5. What does each value come out as?

```typescript
0 || 5;
0 ?? 5;
"" ?? "none";
null ?? "none";
```

Answer:
5 -> 0 is falsy
0 -> 0 isnt null or undefined
""
"none" -> it is null

6. An empty note input gives you '', and you want to show "No note". Do you use || or ?? Why?
   Use ||. '' ?? 'No note' keeps the empty string, while '' || 'No note' gives 'No note'
