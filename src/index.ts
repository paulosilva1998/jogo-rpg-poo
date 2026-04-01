import * as readline from 'readline-sync';
import { Jogador } from "./Jogador.js"; 
import { Inimigo } from "./Inimigo.js"; 

async function iniciarJogo() {
    console.log("=== BEM-VINDO AO NOSSO RPG ===");
    const nome = readline.question("Qual o nome do seu heroi? ");
    const player = new Jogador(nome);

    const inimigos: Inimigo[] = [
        new Inimigo("Goblin", 50, 10),
        new Inimigo("Orc Warrior", 80, 15),
        new Inimigo("Mestre Dragao", 150, 25)
    ];

    // Usando for...of para evitar o erro de 'undefined' ao acessar por índice
    let fase = 1;
    for (const inimigoAtual of inimigos) {
        console.log(`\n--- FASE ${fase}: ${inimigoAtual.nome} ---`);

        while (player.estaVivo() && inimigoAtual.estaVivo()) {
            console.log(`\n${player.nome} HP: ${player.vida} | ${inimigoAtual.nome} HP: ${inimigoAtual.vida}`);
            const acao = readline.question("Pressione [1] para Atacar ou [2] para Fugir: ");

            if (acao === "1") {
                player.atacar(inimigoAtual);
                if (inimigoAtual.estaVivo()) {
                    inimigoAtual.atacar(player);
                }
            } else {
                console.log("Voce fugiu... Game Over.");
                return;
            }
        }

        if (!player.estaVivo()) {
            console.log("\nVoce foi derrotado! Fim de jogo.");
            return;
        }

        console.log(`\nVoce derrotou o ${inimigoAtual.nome}!`);
        player.ganharXp(100); // Sobe de nivel após cada vitoria
        fase++;
    }

    console.log("\nPARABENS! Voce venceu todos os desafios e salvou o reino!");
}

iniciarJogo();