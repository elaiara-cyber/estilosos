# 🌍 Tarefa: Adicionar Botão de Tradução no Menu Superior

## 📌 Repositório de Referência
As referências, base de código e arquivos de suporte para esta implementação estão centralizados no repositório oficial:
👉 **Link do Repositório:** [https://github.com/extensionsapp/translatte]

---

## 🎯 Objetivo
Implementar a funcionalidade de internacionalização (i18n) no **frontend**, permitindo que o usuário altere o idioma do sistema de forma fluida através de bandeiras localizadas no menu superior.

---

## 🛠️ Stack Tecnológica & Requisitos
- **Frontend:** React 18 + Vite + Tailwind CSS

- **Biblioteca:** `i18next` e `react-i18next`


## 🌐 Idiomas Suportados
1. **Inglês Norte-Americano** (Ativado pela bandeira dos EUA 🇺🇸)

2. **Espanhol** (Ativado pela bandeira da Espanha 🇪🇸)

---

## 📁 Estrutura de Pastas e Arquivos (Frontend)
Dentro da pasta `frontend/src/`, organize os arquivos da seguinte forma:

```text
frontend/
└── src/
    ├── i18n/
    │   ├── config.js      # Configuração do i18next
    │   ├── en.json        # Traduções para o Inglês (EUA 🇺🇸)
    │   └── es.json        # Traduções para o Espanhol (Espanha 🇪🇸)
    └── components/
        └── Navbar.jsx     # Menu superior com as bandeiras de seleção

## 3. Componente do Menu Superior
No componente de menu superior (ex: `Navbar`, `Header` ou equivalente):- Adicione um bloco com os botões/ícones das bandeiras (EUA e Espanha).- Ao clicar na bandeira dos EUA, mude o estado global de tradução para `en`.- Ao clicar na bandeira da Espanha, mude o estado global de tradução para `es`.- Salve a preferência do usuário no `localStorage` do navegador para que a página lembre o idioma escolhido ao recarregar.

## 4. Substituição de Textos Estáticos- Substitua todos os textos hardcoded (fixos) do frontend pelas chaves correspondentes do arquivo de tradução.

##OBS: Não alterar a lìngua de outras partes do código, apenas na funcionalidade do que está escrito no frontend para o usuário.

##Todas as alterações devem ser feitas a partir das indicações do arquivo README