const express = require("express");
const app = express();
const PORT = 8081;
const pathfile = "./produtos.json";

/*
ESSE COMANDO AQUI EM BAIXO É USADO PARA O TRATAMENDO DE ERRO
try {
    
} catch (error) {
    
}
ESSE COMANDO AQUI EM BAIXO É USADO PARA O TRATAMENDO DE ERRO
*/

const fs = require("fs");

app.use(express.json()); //Esse app.use configura o MIDDLEWARE
app.post("/produtos", (req, res)=>{
    try {
        const {nome, preco} = req.body

        const produto = {
            nome: nome, 
            preco: preco 
        }
        
        const data = fs.readFileSync(pathfile, "utf-8");
        const produtos = JSON.parse(data);
        
        produtos.push(produto);

        fs.writeFileSync(pathfile, JSON.stringify(produtos, null, 4));

        res.status(201).json({
            message: "Produto cadastrado com sucesso!",
            produto: produto
        })
    } catch (error) {
     
        console.error("Error ao cadastrar produto:", error);
        res.status(500).json({error: "Error interno no servidor ao cadastrar produto!"});
    }
});

app.listen(PORT, ()=>{
    console.log(`Servidor rodando em https:localhost:${PORT}`);
});