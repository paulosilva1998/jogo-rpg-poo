# Trabalho Prático: POO com Jogos

## Descrição do Jogo
Um RPG de console onde o herói enfrenta monstros em turnos para subir de nível e salvar o reino.

## Classes Criadas
- **Personagem (Abstrata):** Base para todos os seres do jogo. Contém nome, vida e força.
- **Jogador:** Subclasse de Personagem com sistema de XP e Nível.
- **Inimigo:** Subclasse de Personagem para os oponentes das fases.

## Aplicação dos Recursos de POO
- **Encapsulamento:** Atributos protegidos (`protected`) e uso de Getters/Setters.
- **Herança:** Jogador e Inimigo herdam de Personagem.
- **Abstração:** A classe Personagem não pode ser instanciada sozinha.

## Como Executar
1. Instalar dependências: `npm install`
2. Executar: `npx tsx src/index.ts`