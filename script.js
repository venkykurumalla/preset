let phones = [];

fetch('phones.json')
  .then(response => response.json())
  .then(data => {
    phones = data;
    filterPhones();
  });

function filterPhones() {
  const segment = document.getElementById("segment").value;

  let filtered = [];

  if (segment === "20-25") {
    filtered = phones.filter(phone =>
      phone.price >= 20000 && phone.price <= 25000
    );
  }
  else if (segment === "25-30") {
    filtered = phones.filter(phone =>
      phone.price > 25000 && phone.price <= 30000
    );
  }
  else if (segment === "30-40") {
    filtered = phones.filter(phone =>
      phone.price > 30000 && phone.price <= 40000
    );
  }

  displayPhones(filtered);
}

function displayPhones(list) {
  const results = document.getElementById("results");
  results.innerHTML = "";

  list.forEach(phone => {

    let tag = "";

    if (phone.name.includes("OnePlus")) {
      tag = "🔥 All Rounder";
    }
    else if (phone.name.includes("POCO")) {
      tag = "🎮 Best Gaming";
    }
    else if (phone.name.includes("iQOO")) {
      tag = "🔋 Best Battery";
    }

if (phone.name.includes("Motorola Edge 60 Pro")) {
  tag = "🔥 Best All Rounder";
}
else if (phone.name.includes("Vivo T4 Pro")) {
  tag = "📸 Best Camera";
}
else if (phone.name.includes("iQOO Neo 10R")) {
  tag = "🎮 Best Gaming";
}
else if (phone.name.includes("Realme P4 Power")) {
  tag = "🔋 Best Battery";
}


    const fileName = phone.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '') + ".html";

    results.innerHTML += `
      <a href="${fileName}" style="text-decoration:none; color:white;">
        <div style="cursor:pointer;">
          <h3>${phone.name}</h3>
          <p style="color:lime;">${tag}</p>
          <p>Price: ₹${phone.price}</p>
        </div>
      </a>
    `;
  });
}
