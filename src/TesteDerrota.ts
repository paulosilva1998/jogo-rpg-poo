import { Jogador } from "./Jogador.js"; 
import { Inimigo } from "./Inimigo.js"; 

async function iniciarJogo() {
    console.log("=== TESTE DE DERROTA NO BOSS ===");
    const player = new Jogador("HeroiTeste");

    const inimigos: Inimigo[] = [
        new Inimigo("Goblin", 50, 10),
        new Inimigo("Orc Warrior", 80, 15),
        new Inimigo("Boss Final", 1000, 50)
    ];

    let fase = 1;
    for (const inimigoAtual of inimigos) {
        console.log(`\n--- FASE ${fase}: ${inimigoAtual.nome} ---`);

        while (player.estaVivo() && inimigoAtual.estaVivo()) {
            player.atacar(inimigoAtual);

            if (inimigoAtual.estaVivo()) {
                inimigoAtual.atacar(player);
            }
        }

        if (!player.estaVivo()) {
            console.log("\nVoce foi derrotado pelo Boss Final! Fim de jogo.");
            return;
        }

        console.log(`\nVoce derrotou o ${inimigoAtual.nome}!`);
        player.ganharXp(100);
        fase++;
    }

    console.log("\nErro no teste: jogador venceu quando deveria perder.");
}

iniciarJogo();