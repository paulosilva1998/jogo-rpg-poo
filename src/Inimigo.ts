import { Personagem } from "./Personagem.js";

export class Inimigo extends Personagem {
    constructor(nome: string, vida: number, forca: number) {
        super(nome, vida, forca);
    }

    // Sobrescrita do método atacar (Polimorfismo)
    // Isso torna o inimigo mais perigoso e aumenta as chances de derrota do jogador
    public override atacar(alvo: Personagem): void {
        // Gera um multiplicador crítico (10% de chance de causar dano dobrado)
        const eCritico = Math.random() > 0.9;
        const multiplicador = eCritico ? 2 : 1;
        
        // Calcula o dano base com uma variação aleatória
        const danoBase = Math.floor(Math.random() * this._forca) + 1;
        const danoTotal = danoBase * multiplicador;

        if (eCritico) {
            console.log(`\n(!) GOLPE CRITICO! O ${this._nome} acertou em cheio!`);
        }

        console.log(`${this._nome} atacou ${alvo.nome} causando ${danoTotal} de dano!`);
        
        // Aplica o dano ao alvo (Jogador)
        alvo.vida -= danoTotal;
    }
}