import express from 'express';

const route = express.Router();

route.get('/', (req, res) => {
    res.send({
        message: 'traer productos',
        status: 200,
        type: "get product"
    });

});

route.post('/', (req, res) => {
    res.send({
        message: 'creando producto',
        status: 200,
        type: "post product"
    });
    
});

route.delete('/', (req, res) => {
    res.send({
        message: 'eliminar producto',
        status: 200,
        type: "delete product"
    });
    
});

route.patch('/', (req, res) => {
    res.send({
        message: 'actualizar producto',
        status: 200,
        type: "patch product"
    });
    
});

route.put('/', (req, res) => {
    res.send({
        message: 'modificar producto',
        status: 200,
        type: "put product"
    });

});

export default route;