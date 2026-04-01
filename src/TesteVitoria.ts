import { Jogador } from "./Jogador.js"; 
import { Inimigo } from "./Inimigo.js"; 

async function iniciarJogo() {
    console.log("=== TESTE DE VITÓRIA ===");
    const player = new Jogador("HeroiTeste");

    const inimigos: Inimigo[] = [
        new Inimigo("Goblin", 50, 0),
        new Inimigo("Orc Warrior", 80, 0),
        new Inimigo("Mestre Dragao", 150, 0)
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
            console.log("\nErro no teste: jogador morreu.");
            return;
        }

        console.log(`\nVoce derrotou o ${inimigoAtual.nome}!`);
        player.ganharXp(100);
        fase++;
    }

    console.log("\nPARABENS! Voce venceu todos os desafios e salvou o reino!");
}

iniciarJogo();