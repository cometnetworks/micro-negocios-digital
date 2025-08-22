document.addEventListener('DOMContentLoaded', () => {
  const productList = document.getElementById('product-list');
  const addBtn = document.getElementById('add-product');
  const voiceBtn = document.getElementById('voice-command-btn');
  const yearSpan = document.getElementById('year');
  yearSpan.textContent = new Date().getFullYear();

  let products = [];

  function renderProducts() {
    productList.innerHTML = products.map((p, i) => `
      <div class="bg-white rounded-lg shadow-md p-4">
        <h3 class="font-semibold">${p.name}</h3>
        <p class="text-gray-700 font-bold">$${p.price} MXN</p>
      </div>`).join('');
  }

  addBtn.addEventListener('click', () => {
    const name = prompt("Nombre del producto:");
    const price = prompt("Precio del producto:");
    if (name && price) {
      products.push({ name, price });
      renderProducts();
    }
  });

  // Voz (Web Speech API)
  voiceBtn.addEventListener('click', () => {
    if (!('webkitSpeechRecognition' in window)) {
      alert("Tu navegador no soporta reconocimiento de voz.");
      return;
    }
    const recognition = new webkitSpeechRecognition();
    recognition.lang = "es-MX";
    recognition.onresult = (event) => {
      const command = event.results[0][0].transcript.toLowerCase();
      if (command.includes("agregar producto")) {
        const name = prompt("Nombre del producto (voz):");
        const price = prompt("Precio del producto:");
        if (name && price) {
          products.push({ name, price });
          renderProducts();
        }
      } else {
        alert("Comando no reconocido: " + command);
      }
    };
    recognition.start();
  });

  renderProducts();
});
