# Objetivo
Melhorar a experiência do usuário na conexão com o lamma.


## Back
- Incluir um método que retorna se o lamma está disponível
- Nesse endpoint retornar a lista de modelos dispoíveis

## Layout
- Lista os modelos disponíveis do lamma em um combobox no canto superior direito (ao lado do botão de iniciar scan)
- Se não houver conexão com o lamma, devemos esconder os botões relacionados a ele
- A mensagem das tags devem dizer que precisa do lamma e um link para a doc do lamma
- Passe como parametro ao aiScan o modelo selecionado, na montagem do prompt ele irá buscar da prop
