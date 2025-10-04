const {pool} = require('../Database/db')

const getUsers = async (req, res)=> {
    try{
        const [rows] = await pool.query('SELECT * FROM users');
        res.json(rows)
    } catch (err){
        console.error(err)
        res.status(500).json({error:'Erro ao buscar usuários'});
    }
};

// Get User by ID
const getUser = async (req, res) =>{
    try{
    const { id} = req.params;
    
    //verifica id informado
    if(!id || isNaN(id)){
        return res.status(400).json({error:'ID ERROR'})
    }
    const [rows] = await pool.query('SELECT * FROM users WHERE id = ?', [id]);
    
    if(rows.length === 0) {
        return res.status(404).json({ message:'User not found'})
    }
    res.json(rows[0])
}catch(err){
    console.error(err);
    res.status(500).json({error:"error at locate user"})
}}; 


// Create User
const createUser = async (req, res) =>{
    try{
        const {name, email} = req.body;
        const [result] = await pool.query('INSERT INTO users (name, email) VALUES (?, ?)', [ name, email])
        res.status(201).json({id: result.insertId, name, email});
    } catch(err) {
        console.error(err);
        res.status(500).json({error: 'Can not create user!'})
    }
}

// Update User
const updateUser = async (req, res) =>{
    try{
        const {name, email} = req.body
        const [result] = await pool.query('UPDATE users SET name = ?, email = ? WHERE id = ? ' , [name, email, req.params.id]);

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'User not found!'})
        }
        res.json({id: req.params.id, name, email})
    }catch (err){
        console.error(err);
        res.status(500).json({error: 'Can not update user!'});
    }
 }

//Delete user
const deleteUser = async (req, res) =>{
    try{
        const [result] = await pool.query('DELETE FROM users WHERE id = ?', [req.params.id])
        
        if(result.affectedRows === 0) {
            return res.status(404).json({message: 'User not found'});
        } res.json({ message: 'User deleted successfully!'})
    }catch(err){
        console.error(err); 
            res.status(500).json({error: 'Can not delete user!'})
        }


    }
module.exports = {getUsers, createUser, getUser, updateUser, deleteUser}