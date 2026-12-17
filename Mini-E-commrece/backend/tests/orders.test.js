const { test } = require('node:test');
const assert = require('node:assert/strict');
const mongoose = require('mongoose');
const express = require('express');
const { randomUUID } = require('node:crypto');
const Product = require('../models/Product');

test('checkout isolates receipts, replays retries and rolls back stock on a conflict', async t => {
  const uri = process.env.TEST_MONGODB_URI;
  assert.match(uri || '', /^mongodb:\/\/127\.0\.0\.1:\d+\/shoptest\?directConnection=true$/);
  process.env.JWT_SECRET = randomUUID();
  await mongoose.connect(uri);
  t.after(() => mongoose.disconnect());
  const app = express();
  app.use(express.json());
  app.use('/auth', require('../routes/auth'));
  app.use('/orders', require('../routes/orders'));
  const server = app.listen(0,'127.0.0.1');
  await new Promise(resolve => server.once('listening', resolve));
  t.after(() => server.close());
  async function call(path, token, data, key = randomUUID()) {
    const response = await fetch('http://127.0.0.1:' + server.address().port + path, {
      method: data ? 'POST' : 'GET',
      headers: { 'Content-Type':'application/json', Authorization:token ? 'Bearer '+token : '', 'Idempotency-Key':key },
      body: data ? JSON.stringify(data) : undefined
    });
    return { status:response.status, data:await response.json() };
  }
  const register = async () => (await call('/auth/register', null, {
    name:'Test Account',email: randomUUID()+'@example.invalid',password:randomUUID()
  })).data.token;
  const user = await register(), other = await register();
  assert.ok(user && other);
  const p = await Product.create({ name:'Book', description:'Test', category:'Books', image:'sample', price:1.05, stock:2 });
  const data = { items:[{id:p.id,quantity:1}], expectedTotalCents:116 };
  const key = randomUUID();
  assert.equal((await call('/orders',null,data)).status,401);
  assert.equal((await call('/orders',user,{...data,items:[...data.items,...data.items]})).status,400);
  assert.equal((await call('/orders',user,{...data,expectedTotalCents:115})).status,409);
  assert.equal((await Product.findById(p.id)).stock,2);
  const results = await Promise.all([call('/orders',user,data,key),call('/orders',user,data,key)]);
  assert.deepEqual(results.map(r=>r.status).sort(),[200,201]);
  assert.equal(results[0].data.orderId,results[1].data.orderId);
  assert.equal((await Product.findById(p.id)).stock,1);
  assert.equal((await call('/orders',user,{...data,expectedTotalCents:99},key)).status,409);
  assert.equal((await call('/orders',other)).data.orders.length,0);
  const last = await Promise.all([call('/orders',other,data),call('/orders',other,data)]);
  assert.deepEqual(last.map(r=>r.status).sort(),[201,409]);
  assert.equal((await Product.findById(p.id)).stock,0);
  await Product.updateOne({_id:p.id},{price:3});
  const receipt = (await call('/orders',user)).data.orders[0];
  assert.equal(receipt.items[0].unitCents,105);
  assert.equal(receipt.totalCents,116);
});
