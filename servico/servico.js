import pool from './conexao.js'

export async function retornaMedicos(){
    const conexao = await pool.getConnection()

    let medicosbd = await conexao.query('SELECT id, nome, telefone, email, descricao FROM medicos')
    let medicos = medicosbd[0]

    conexao.release()

    return medicos
}