import express from 'express';
const app = express();
const port = 3000;

import user from './route/user.js';
import product from './route/product.js';
import ana from './route/ana.js';

app.use('/user', user);
app.use('/product', product);
app.use('/ana', ana);

app.listen(port, () => {
    console.log(`http://localhost:${port}`);
    console.log(`http://127.0.0.1:${port}`);
    console.log(`http://[::]:${port}`);
});

