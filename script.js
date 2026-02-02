const ROWS = 20, COLS = 40;
let grid = Array(ROWS).fill().map(() => Array(COLS).fill(0));
let shelfData = {}; 
let inventory = []; 
let robotPos = { x: 0, y: 0 };

function init() {
    const gridEl = document.getElementById('warehouse-grid');
    for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
            const cell = document.createElement('div');
            cell.id = `cell-${r}-${c}`;
            cell.className = 'cell';
            cell.onmouseover = () => { document.getElementById('coord-helper').innerText = `Row: ${r} | Col: ${c}`; };
            cell.onclick = () => { grid[r][c] = 1; render(); };
            gridEl.appendChild(cell);
        }
    }
    render();
}

async function executeStock() {
    const name = document.getElementById('itemName').value;
    const r = parseInt(document.getElementById('posX').value);
    const c = parseInt(document.getElementById('posY').value);

    if (!name || isNaN(r) || isNaN(c)) return alert("Missing inputs!");

    // 1. Generate SKU and Show it immediately
    const sku = `${name.substring(0,3).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`;
    log(`NEW SKU CREATED: [ ${sku} ] - Moving to pick up...`);

    // Ensure shelf exists
    grid[r][c] = 1;
    if (!shelfData[`${r},${c}`]) shelfData[`${r},${c}`] = { qty: 0, items: [] };

    // 2. Robot Movement
    await moveRobot(0, 0); // To Dock
    await moveRobot(r, c); // To Shelf

    // 3. Update Inventory
    shelfData[`${r},${c}`].qty += 1;
    shelfData[`${r},${c}`].items.push(sku);
    inventory.push({ sku, name, r, c });

    updateTable();
    render();
    log(`SUCCESS: ${sku} stored at ${r},${c}. Current Shelf Qty: ${shelfData[`${r},${c}`].qty}`);
}

async function executeFetch() {
    const sku = document.getElementById('skuInput').value.trim();
    const idx = inventory.findIndex(i => i.sku === sku);

    if (idx === -1) return alert("SKU NOT FOUND! Copy from the table below.");

    const item = inventory[idx];
    log(`FETCHING SKU: ${sku}...`);

    await moveRobot(item.r, item.c); // To Shelf
    await moveRobot(ROWS - 1, COLS - 1); // To Exit

    shelfData[`${item.r},${item.c}`].qty -= 1;
    inventory.splice(idx, 1);

    updateTable();
    render();
    log(`DELIVERED: ${sku} is at the packaging area.`);
}

async function moveRobot(tx, ty) {
    while (robotPos.x !== tx || robotPos.y !== ty) {
        if (robotPos.x < tx) robotPos.x++;
        else if (robotPos.x > tx) robotPos.x--;
        if (robotPos.y < ty) robotPos.y++;
        else if (robotPos.y > ty) robotPos.y--;
        render();
        await new Promise(r => setTimeout(r, 30));
    }
}

function render() {
    for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
            const el = document.getElementById(`cell-${r}-${c}`);
            el.className = 'cell';
            el.style.backgroundColor = '';
            el.innerText = '';

            if (r === robotPos.x && c === robotPos.y) {
                el.classList.add('robot');
            } else if (r === 0 && c === 0) {
                el.classList.add('dock');
            } else if (r === 19 && c === 39) {
                el.classList.add('exit');
            } else if (grid[r][c] === 1) {
                el.classList.add('shelf');
                const qty = shelfData[`${r},${c}`]?.qty || 0;
                if (qty > 0) {
                    el.innerText = qty;
                    el.style.backgroundColor = qty === 1 ? '#27ae60' : qty === 2 ? '#f1c40f' : '#e74c3c';
                }
            }
        }
    }
}

function updateTable() {
    const body = document.getElementById('invBody');
    body.innerHTML = inventory.map(i => `<tr onclick="document.getElementById('skuInput').value='${i.sku}'" style="cursor:pointer"><td>${i.sku}</td><td>${i.name}</td><td>${i.r},${i.c}</td></tr>`).join('');
}

function log(msg) { document.getElementById('status-log').innerText = `System: ${msg}`; }

init();