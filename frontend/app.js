let provider;
let signer;
let contract;

const connectBtn = document.getElementById("connectBtn");
const walletEl = document.getElementById("wallet");
const statusEl = document.getElementById("status");
const addIconBtn = document.getElementById("addIconBtn");
const refreshBtn = document.getElementById("refreshBtn");
const iconListEl = document.getElementById("iconList");

function setStatus(message) {
  statusEl.textContent = message;
}

async function connectWallet() {
  if (!window.ethereum) {
    setStatus("ไม่พบ MetaMask");
    return;
  }

  provider = new ethers.BrowserProvider(window.ethereum);
  await provider.send("eth_requestAccounts", []);
  signer = await provider.getSigner();
  const address = await signer.getAddress();

  walletEl.textContent = `เชื่อมต่อแล้ว: ${address}`;

  if (!window.CONTRACT_ADDRESS || window.CONTRACT_ADDRESS.includes("PASTE_")) {
    setStatus("กรุณาแก้ contractConfig.js ด้วย address หลัง deploy");
    return;
  }

  contract = new ethers.Contract(window.CONTRACT_ADDRESS, window.CONTRACT_ABI, signer);
  setStatus("พร้อมใช้งานแล้ว");
  await renderIcons();
}

async function addIcon() {
  if (!contract) {
    setStatus("กรุณาเชื่อมต่อ wallet ก่อน");
    return;
  }

  const name = document.getElementById("iconName").value.trim();
  const priceEth = document.getElementById("iconPrice").value.trim();
  const iconURL = document.getElementById("iconUrl").value.trim();

  if (!name || !priceEth || !iconURL) {
    setStatus("กรอกข้อมูลให้ครบ");
    return;
  }

  try {
    setStatus("กำลังส่งธุรกรรมเพิ่มไอคอน...");
    const tx = await contract.addIcon(name, ethers.parseEther(priceEth), iconURL);
    await tx.wait();
    setStatus("เพิ่มไอคอนสำเร็จ");

    document.getElementById("iconName").value = "";
    document.getElementById("iconPrice").value = "";
    document.getElementById("iconUrl").value = "";

    await renderIcons();
  } catch (error) {
    setStatus(`เพิ่มไอคอนไม่สำเร็จ: ${error.shortMessage || error.message}`);
  }
}

async function buyIcon(iconId, priceWei) {
  if (!contract) {
    setStatus("กรุณาเชื่อมต่อ wallet ก่อน");
    return;
  }

  try {
    setStatus(`กำลังซื้อไอคอน #${iconId} ...`);
    const tx = await contract.buyIcon(iconId, { value: priceWei });
    await tx.wait();
    setStatus(`ซื้อไอคอน #${iconId} สำเร็จ`);
    await renderIcons();
  } catch (error) {
    setStatus(`ซื้อไม่สำเร็จ: ${error.shortMessage || error.message}`);
  }
}

async function renderIcons() {
  if (!contract) {
    return;
  }

  const count = Number(await contract.iconCount());
  iconListEl.innerHTML = "";

  if (count === 0) {
    iconListEl.innerHTML = "<p>ยังไม่มีไอคอนในระบบ</p>";
    return;
  }

  for (let i = 1; i <= count; i++) {
    const icon = await contract.icons(i);

    const item = document.createElement("div");
    item.className = "icon-item";

    const priceEth = ethers.formatEther(icon.price);
    item.innerHTML = `
      <div class="row">
        <div>
          <p><strong>#${icon.id.toString()} - ${icon.name}</strong></p>
          <p>ราคา: ${priceEth} ETH</p>
          <p>Seller: ${icon.seller}</p>
          <p>สถานะ: ${icon.sold ? "ขายแล้ว" : "ยังไม่ขาย"}</p>
        </div>
        <div>
          <img src="${icon.iconURL}" alt="${icon.name}" />
        </div>
      </div>
    `;

    if (!icon.sold) {
      const buyBtn = document.createElement("button");
      buyBtn.textContent = `ซื้อไอคอน #${icon.id.toString()}`;
      buyBtn.onclick = () => buyIcon(icon.id, icon.price);
      item.appendChild(buyBtn);
    }

    iconListEl.appendChild(item);
  }
}

connectBtn.addEventListener("click", connectWallet);
addIconBtn.addEventListener("click", addIcon);
refreshBtn.addEventListener("click", renderIcons);
