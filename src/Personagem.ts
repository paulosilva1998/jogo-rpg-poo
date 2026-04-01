export abstract class Personagem {
    protected _nome: string;
    protected _vida: number;
    protected _vidaMaxima: number;
    protected _forca: number;

    constructor(nome: string, vida: number, forca: number) {
        this._nome = nome;
        this._vida = vida;
        this._vidaMaxima = vida;
        this._forca = forca;
    }

    // Getters e Setters (Encapsulamento)
    public get nome(): string { return this._nome; }
    public get vida(): number { return this._vida; }
    public get forca(): number { return this._forca; }

    public set vida(valor: number) {
        this._vida = valor < 0 ? 0 : valor;
    }

    public estaVivo(): boolean {
        return this._vida > 0;
    }

    public atacar(alvo: Personagem): void {
        const dano = Math.floor(Math.random() * (this._forca + 1));
        console.log(`${this._nome} atacou ${alvo.nome} e causou ${dano} de dano!`);
        alvo.vida -= dano;
    }
}