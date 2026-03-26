const prisma = require('../../lib/prisma')

const getHello = async (req, res) => {
    const target = await prisma.target.findMany()
    res.json({
        message: 'Your target listed here!',
        target
    })
}

const postData = async (req, res) => {
    const data = req.body
    const target = await prisma.target.create({
        data: {
            ip: data.target.ip,
            port: parseInt(data.target.port),
        }
    })

    res.json({
        message: 'Posting data success!',
        target
    })
}


module.exports = { getHello, postData }