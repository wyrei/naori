## Summary: Which Data Structure to Use:

Sources of Data

1. From the program itself: Data writtent directly in source code (e.g. Status messages)
2. From the UI: Data input from the user or data written in DOM (e.g. tasks in todo app)
3. From external sources: Data fetched for example from web API (e.g. recipe objects)

### Collection of data

- Where do we store? -> Data Structures
  - simple list of data:
    - `Array` or `Sets`
  - key/value pairs:
    - `Objects` or `Maps`

## Arrays vs Sets and Objects vs Maps

### Arrays

- use when you need ordered list of values
- use when you need to manipulate data

### Sets

- use when you need to work with unique values
- use when high-performance is really important
- use to remove duplicates from arrays

### Objects

- more traditional key/valaue store ("abused" objects)
- easier to write and access values with . and []
- **use when you need to include functions (methods)**
- **use when working with JSON (can convert to map)**

### Maps

- better performance
- keys can have any data type
- easy to iterate
- easy to compute size
- **use when you simply need to mak key to values**
- **use when you need keys that are not STRINGS.**
