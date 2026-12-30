import "./style.css";

document.querySelector<HTMLDivElement>("#app")!.innerHTML = `
<section id="center">
  <form class="expense-form">
    <fieldset>
        <legend>Add expense</legend>
        <p>
            <label for="amount">Amount</label>
            <input type="number" id="amount" name="amount" required>
        </p>
        <p>
            <label for="category">Category</label>
            <select name="category" id="category" required>
                <option value="">--Please choose an option--</option>
                <option value="food">Food</option>
                <option value="bills" selected>Bills</option>
                <option value="personal">Personal</option>
            </select>
        </p>
        <p>
            <label for="date">Date</label>
            <input type="date" id="date" required>
        </p>
        <p>
            <label for="note">Note</label>
            <input type="text" id="note" name="note">
        </p>
    </fieldset>

    <button type="submit">Add expense</button>
  </form>
  
  <ul>
    <li></li>
  </ul>
</section>
`;
