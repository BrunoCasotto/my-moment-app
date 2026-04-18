# Scan de imagens em background com IA

## Objetivo
Quando o método ai-scan no arquivo main/main.js for chamado pelo client-side, devemos iniciar a seguinte tarefa

## TODO
- Chamar um arquivo externo dentro da pasta ai ou usecase ( o que for melhor ) que inicia as seguintes etapas:
1) Busca as photos que foram escaneadas anteriormente dentro do repositório de photos
2) Consegue se conectar a uma LLM
3) Busca a foto utilizando seu filepath par montar o payload
4) Realiza um pedido para a LLM passando a foto como parametro (seguindo o padrão de chamada para LLM) pedindo que ela gere 5 palavras (tags) para identificar a foto
5) Com as 5 palavras, vamos atualizar no banco de dados a foto correspondente incluindo no campo tags essa informação


## IMPORTANTE

Tudo deve ocorrer em **Background** e devemos disponibilizar um método no main que indica se esta ocorrendo ess processo ou não.

Também devemos disponibilizar em main um método que da um pause nesse processo.

## Conexões

Para nosso teste vamos manter a configuração de acesso a LLM em um mock (url, porta etc...), mas permitir que seja conectada a providers externos (gemini, chatGPT) ou providers locais (ollama).

Para nosso teste vai ser ollama com a seguinte configuração:
OLLAMA_URL = "http://localhost:11434/api/generate"
MODEL_NAME = "qwen2.5-coder:7b" # Certifique-se de que deu 'ollama pull gemma2' antes
