import express from 'express';

const route = express.Router();

route.get('/', (req, res) => {
    res.send({
        user : 'ana',
        age : 18,
        from : 'valledupar'
    });
});


export default route;