import { Jogador } from "./Jogador.js"; 
import { Inimigo } from "./Inimigo.js"; 

async function iniciarJogo() {
    console.log("=== TESTE DE FUGA ===");
    const player = new Jogador("HeroiTeste");

    const inimigos: Inimigo[] = [
        new Inimigo("Goblin", 50, 10)
    ];

    for (const inimigoAtual of inimigos) {
        console.log(`\n--- FASE: ${inimigoAtual.nome} ---`);

        while (player.estaVivo() && inimigoAtual.estaVivo()) {
            console.log("Voce fugiu... Game Over.");
            return;
        }
    }
}

iniciarJogo();