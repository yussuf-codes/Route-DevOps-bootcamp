const express = require('express');
const app = express()
const port = 6000

app.get('/', (req, res) => {
    res.send('Hello from Docker!')
})

app.listen(port, () => {
    console.log(`express_app listening on port ${port}`)
})
