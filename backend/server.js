const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const fs = require('fs').promises;
const path = require('path');

const app = express();
app.use(bodyParser.json());
app.use(cors());

const dataFile = path.join(__dirname, 'data.json');

async function getData() {
  try {
    const data = await fs.readFile(dataFile, 'utf8');
    return JSON.parse(data);
  } catch (err) {
    if (err.code === 'ENOENT') {
      const initialData = {
        products: [],
        sales: [],
        customers: [],
        inventoryTransactions: [],
        nextId: {
          products: 1,
          sales: 1,
          customers: 1,
          inventoryTransactions: 1
        }
      };
      await fs.writeFile(dataFile, JSON.stringify(initialData, null, 2));
      return initialData;
    }
    throw err;
  }
}

async function saveData(data) {
  await fs.writeFile(dataFile, JSON.stringify(data, null, 2));
}

// ------------------ Products ------------------
app.get('/api/products', async (req, res) => {
  const data = await getData();
  res.json(data.products);
});

app.post('/api/products', async (req, res) => {
  const data = await getData();
  const { name, description, category, price, initialQuantity } = req.body;
  const newProduct = {
    id: data.nextId.products++,
    name,
    description,
    category,
    price: parseFloat(price),
    quantity: parseInt(initialQuantity) || 0
  };
  data.products.push(newProduct);
  await saveData(data);
  res.json(newProduct);
});

app.put('/api/products/:id', async (req, res) => {
  const data = await getData();
  const index = data.products.findIndex(p => p.id == req.params.id);
  if (index !== -1) {
    const { name, description, category, price, quantity } = req.body;
    data.products[index] = {
      ...data.products[index],
      name,
      description,
      category,
      price: parseFloat(price),
      quantity: parseInt(quantity)
    };

    // Automatically remove product if quantity <= 0
    if (data.products[index].quantity <= 0) {
      data.products.splice(index, 1);
      await saveData(data);
      return res.json({ message: 'Product removed as quantity reached 0' });
    }

    await saveData(data);
    res.json(data.products[index]);
  } else {
    res.status(404).json({ error: 'Product not found' });
  }
});

app.delete('/api/products/:id', async (req, res) => {
  const data = await getData();
  const index = data.products.findIndex(p => p.id == req.params.id);
  if (index !== -1) {
    data.products.splice(index, 1);
    await saveData(data);
    res.json({ success: true });
  } else {
    res.status(404).json({ error: 'Product not found' });
  }
});

// ------------------ Stock Add ------------------
app.post('/api/stock/add', async (req, res) => {
  const data = await getData();
  const { productId, amount } = req.body;
  const product = data.products.find(p => p.id == productId);
  if (product) {
    product.quantity += parseInt(amount);
    data.inventoryTransactions.push({
      id: data.nextId.inventoryTransactions++,
      productId,
      type: 'add',
      amount: parseInt(amount),
      date: new Date().toISOString()
    });
    await saveData(data);
    res.json({ success: true });
  } else {
    res.status(404).json({ error: 'Product not found' });
  }
});

// ------------------ Customers ------------------
app.get('/api/customers', async (req, res) => {
  const data = await getData();
  res.json(data.customers);
});

app.post('/api/customers', async (req, res) => {
  const data = await getData();
  const { name, contact } = req.body;
  const newCustomer = { id: data.nextId.customers++, name, contact };
  data.customers.push(newCustomer);
  await saveData(data);
  res.json(newCustomer);
});

app.put('/api/customers/:id', async (req, res) => {
  const data = await getData();
  const index = data.customers.findIndex(c => c.id == req.params.id);
  if (index !== -1) {
    const { name, contact } = req.body;
    data.customers[index] = { ...data.customers[index], name, contact };
    await saveData(data);
    res.json(data.customers[index]);
  } else {
    res.status(404).json({ error: 'Customer not found' });
  }
});

app.delete('/api/customers/:id', async (req, res) => {
  const data = await getData();
  data.customers = data.customers.filter(c => c.id != req.params.id);
  await saveData(data);
  res.json({ success: true });
});

// ------------------ Sales ------------------
app.get('/api/sales', async (req, res) => {
  const data = await getData();
  res.json(data.sales);
});

app.post('/api/sales', async (req, res) => {
  const data = await getData();
  const { customerId, products } = req.body;

  for (let item of products) {
    const product = data.products.find(p => p.id == item.productId);
    if (!product || product.quantity < item.quantity) {
      return res.status(400).json({ error: `Insufficient stock for product ${item.productId}` });
    }
  }

  let total = 0;
  for (let item of products) {
    const product = data.products.find(p => p.id == item.productId);
    product.quantity -= item.quantity;
    total += product.price * item.quantity;
    data.inventoryTransactions.push({
      id: data.nextId.inventoryTransactions++,
      productId: item.productId,
      type: 'deduct',
      amount: item.quantity,
      date: new Date().toISOString()
    });

    // Auto-remove product if quantity <= 0
    if (product.quantity <= 0) {
      data.products = data.products.filter(p => p.id != product.id);
    }
  }

  const newSale = { id: data.nextId.sales++, customerId, products, date: new Date().toISOString(), total };
  data.sales.push(newSale);
  await saveData(data);
  res.json(newSale);
});

// ------------------ Reports ------------------
app.get('/api/reports/lowstock', async (req, res) => {
  const data = await getData();
  res.json(data.products.filter(p => p.quantity < 10));
});

app.get('/api/reports/sales_total', async (req, res) => {
  const data = await getData();
  const totalSales = data.sales.reduce((sum, sale) => sum + sale.total, 0);
  res.json({ totalSales });
});

app.get('/api/inventory/transactions', async (req, res) => {
  const data = await getData();
  res.json(data.inventoryTransactions);
});

// ------------------ Start Server ------------------
const PORT = process.env.PORT || 3002;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
