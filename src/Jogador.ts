import { Personagem } from "./Personagem.js"; // Lembre-se do .js se estiver usando type: module

export class Jogador extends Personagem {
    private _nivel: number = 1;
    private _xp: number = 0;

    constructor(nome: string) {
        // O super chama o construtor da classe pai (Personagem)
        super(nome, 100, 20); 
    }

    public ganharXp(quantidade: number): void {
        this._xp += quantidade;
        // Se der erro no _nome aqui, mude para 'this.nome' (usando o getter)
        console.log(`${this.nome} ganhou ${quantidade} de XP!`);
        
        if (this._xp >= 100) {
            this.subirNivel();
        }
    }

    private subirNivel(): void {
        this._nivel++;
        this._xp = 0;
        
        // ATENÇÃO: Para esses campos funcionarem, eles devem ser PROTECTED na classe Personagem
        this._vidaMaxima += 30;
        this.vida = this._vidaMaxima; 
        this._forca += 10;
        
        console.log(`\n--- LEVEL UP! ${this.nome} agora esta no nivel ${this._nivel}! ---`);
        console.log(`Status Atuais: Vida: ${this._vidaMaxima}, Forca: ${this._forca}\n`);
    }
}