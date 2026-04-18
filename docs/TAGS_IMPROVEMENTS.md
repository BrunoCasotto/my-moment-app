# Objetivo
> Melhorar a experiência do usuário para identificar quais tags disnponíveis existem

## Layout
- No menu lateral que tem Home, Day, Month, Year, Tags, (remova essas opções) devemos exibir uma lista de tags disponíveis.
- Será uma lista de checkbox com as tags disponíveis. Quando o usuário clicar em uma tag, ela será o filtro para as fotos exibidas no momento.
- Adicione um botão de aplicar filtros acima da lista de checkboxes.
- Quando não houver tags para exibir, apenas inclua uma label explicando.

## Clique na foto
- Inclua a opção de clicar na foto e ampliar em um modal.
- Ao parar o mouse em cima da foto exiba a data (formatada em dd-mm-yyyy)


## Funcionalidade de tags
- Crie usecases para manipular a tag getCurrentTags
- Se necessário crie um repositorio para persistir as tags
- Quando o ai scan ocorrer devemos obter as tags, publicar na foto, publicar na tabela de tags

## Opções de busca:
- Incluir filtros no método findPaged do photoRepository
- Incluir filtro por termo no findPaged do photorepository, quando o usuário digitar um termo ele deve buscar nas tags