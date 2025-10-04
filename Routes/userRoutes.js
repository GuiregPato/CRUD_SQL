const userControll = require('../Controller/userControll')
const router = require('express').Router();

router.get('/users',userControll.getUsers)
router.get('/getuser/:id', userControll.getUser)
router.post('/users', userControll.createUser)
router.put('/users/:id', userControll.updateUser)
router.delete('/users/:id', userControll.deleteUser)


module.exports = router