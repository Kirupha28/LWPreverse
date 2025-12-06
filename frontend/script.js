async function loadItems() {
    const res = await fetch("/api/items");
    const data = await res.json();

    const list = document.getElementById("list");
    list.innerHTML = "";

    data.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item.name;
        list.appendChild(li);
    });
}

async function addItem() {
    const value = document.getElementById("item").value;

    await fetch("/api/items", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: value })
    });

    loadItems();
}

loadItems();

