# Organizador de fotos

### Objetivo:
Um aplicativo desktop que possibilita organizar uma grande quantidade de fotos desorganizadas, permitindo que automaticamente as fotos sejam identificadas e organizadas para facilitar a busca das fotos pelo ususario.

O layout dessa aplicação deverá ser semelhando ao google photos, onde podemos buscar conjunto de fotos por grupos exemplo: grouped by day, grouped by month, grouped by year.

Tambem será possível identificar cada foto automaticamente com flags, exemplo: Pessoa, Mulher, Criança, Praia, Futebol, Carro, Ar livre, Sala, Televisão, Cinema, etc...

### Layout
- O layout do app deve ser minimalista
- Considere o uso do tailwind para facilitar a construção das páginas
- Use o material design como referência dos componentes
- A página será uma página simples composta por:
    * Barra de busca no topo, centralizada
    * Logo a esquerda
    * um grid de fotos que ocupa todo expaço abaixo do header
    * um menu lateral (a esquerda) que permite que o usuário realize as açoes nas fotos
- A foto poderá ser selecionada e exibidar em formato maior (modal)
- As tagas das fotos poderão ser exibidas em tags abaixo de cada foto (de maneira reduzida)
- As informações de data, tamanho etc devem ser exibidas no hover do usuário
- Um loader com simbolo de IA (estrela) poderá estar rodando no header a direita indicando que o tagueamento das fotos está ocorrendo

### Paleta de cores
- Paleta de cores minimalista
- Composta por cores que remetem ao google (verde, vermelho, azul, e branco)
- Possibilidade de mudança de tema conforme o sistema do usuário
- Animações simples que não exija muito do sistema

### Arquitetura simplificada:
- O aplicativo será desenvolvido em electron com javascript
- Será possível configurar uma API key e rota para um LLM que será utilizado para identificar as fotos
- O processo de identificação e tag de fotos poderá ser solicitado e irá rodar em background
- Todo catalogo deverá ser guardado dentro de um banco de dados que segue uma estrutura parecida com a seguir: filepaht: string, filename: string, size: int, takeDate: Data, tags: string[]
- Com base nessa tabela podemos exibir um grid de fotos e realizar busca
- O banco de dados pode ser local e ter performance para executar queries de maneira performatica
- O processo de criar tags com IA poderá ser executado em background

### Arquitetura detalhada:

#### Bibliotecas
- Banco de dados better-sqlite3
- Electron
- VueJs
- TailwindCSS
- Node.js
- Typescript


#### Estrutura de dados
** Banco: **
CREATE TABLE photos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    filepath TEXT UNIQUE,
    filename TEXT,
    size INTEGER,
    takeDate DATETIME,
    month_year TEXT, -- Ex: "03-2026" para facilitar agrupamento
    tags TEXT        -- Armazenado como JSON ou string separada por vírgula
);

** Typescript: **
``` Javsript
interface Photos {
    id: number;
    filepath: string
    filename: string;
    size: number;
    takeDate: Date;
    month_year: string;
    tags: string[]
}
```