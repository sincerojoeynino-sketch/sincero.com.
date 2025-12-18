document.addEventListener('DOMContentLoaded', () => {
    // Select elements once
    const form = document.getElementById('expense-form');
    const list = document.getElementById('expense-list');
    const filter = document.getElementById('category-filter');
    const totalSpan = document.getElementById('total-balance');
    
    // Select specific input fields to avoid ID conflicts with labels
    const nameInput = form.querySelector('input[type="text"]');
    const amountInput = form.querySelector('input[type="number"]');
    const categoryInput = form.querySelector('select:not(#category-filter)');

    // Load data from localStorage
    let expenses = JSON.parse(localStorage.getItem('expenses')) || [];

    const render = () => {
        const selectedCategory = filter.value;
        
        // 1. Filter expenses
        const filtered = selectedCategory === 'All' 
            ? expenses 
            : expenses.filter(e => e.category === selectedCategory);

        // 2. Display List
        list.innerHTML = filtered.length > 0 
            ? filtered.map(e => `
                <li class="expense-item">
                    <div class="expense-details">
                        <strong>${e.name}</strong> <small>(${e.category})</small>
                    </div>
                    <div class="expense-actions">
                        <span class="expense-amount">₱${parseFloat(e.amount).toFixed(2)}</span>
                        <button class="delete-btn" onclick="deleteExpense(${e.id})">✖</button>
                    </div>
                </li>`).join('')
            : '<li style="text-align:center; color:#eee; background: rgba(0,0,0,0.5);">No expenses found.</li>';

        // 3. Update Total and LocalStorage
        const total = expenses.reduce((sum, e) => sum + parseFloat(e.amount), 0);
        totalSpan.textContent = total.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2});
        localStorage.setItem('expenses', JSON.stringify(expenses));
    };

    form.onsubmit = (e) => {
        e.preventDefault();
        
        const newExpense = {
            id: Date.now(),
            name: nameInput.value,
            amount: parseFloat(amountInput.value),
            category: categoryInput.value
        };

        expenses.push(newExpense);
        form.reset();
        render();
    };

    // Global function for the delete button
    window.deleteExpense = (id) => {
        expenses = expenses.filter(e => e.id !== id);
        render();
    };

    filter.onchange = render;
    render(); // Initial call to display data
});