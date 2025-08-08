# Projeto 1 (Sprint 1) - Artificial Intelligence 

                                                  USER REGISTRATION INTERFACE SYSTEM

Este projeto – desenvolvido como parte da avaliação do Projeto 1, na Compass UOL – é um sistema de cadastro de usuários construído com HTML, CSS e JavaScript, utilizando o localStorage para persistência de dados no navegador.

* Para acesso à versão **Inglês** deste documento [clique aqui](./README-EN.md).

* Desenvolvedor: ***William Santos*** 

------------------------------------------------------------------------------------------------

> 
> ### **📁 Estrutura das Pastas e Arquivos:**  
> 
> 📁 **sprint-1-julho/** → index.html | read-data.html |  README.md | README-EN.md    
> |  
> 📁 **css/** → style.css    
> |  
> 📁 **scripts/** → index.js | read-data.js  
> |  
> 📁 **assets/** → compass-logo.png | READ-data.png | know_how-create-page1.png | know_how-create-page2.png | know_how-create-page3.png | know_how-read_data-page1.png  


> ### 🛠️ **Desenvolvimento do Projeto:**
> 
> O projeto foi desenvolvido com o objetivo de criar um sistema simples de cadastro e visualização de usuários utilizando tecnologias como HTML, CSS e JavaScript.
>
> * A estrutura da aplicação se divide em duas páginas HTML, cada uma utilizando scripts JS separados a fim de evitar inconsistências:     
> 
>   **1) index.html ⟺ index.js:** formulário para cadastro de usuários.   
>   **2) read-data.html ⟺ read-data.js:** exibição dos dados cadastrados.    
> 
> * Os dados são armazenados no localStorage do navegador para a persistência.  
> 
> * Durante o desenvolvimento, foram aplicadas boas práticas de codificação como:   
>   **1)** Organização de arquivos em pastas -> assets, scripts e css.    
>   **2)** Separação de responsabilidades -> HTML para estrutura, CSS para estilo e JS para lógica.    
>   **3)** Utilização de addEventListener para manipulação de eventos.  
>   **4)** Implementação de confirmação via confirm() para atualizar registros.  
>   **5)** Uso de arrow functions:  
>   * Padrão mais moderno e recomendado para funções pequenas e de contexto.    
>   * Internamente já coleta os dados do DOM, não precisa passar nada.    
>   * É mais enxuta, focada só na criação do objeto.  
>   * Não inclui métodos dentro do objeto, mantendo a responsabilidade única (criar o objeto e devolver).  

> ### ⚠️ **Desafio Encontrados:**
>     
> Durante o desenvolvimento do projeto, alguns desafios foram encontrados:  
>  
> * Entendimento da manipulação do localStorage e sua estrutura de dados;  
>  
> * Lidar com o DOM para criar dinamicamente as linhas da tabela com base nos dados salvos;  
>   
> * Implementar uma confirmação antes de deletar atualizar os registros;  
>  
> * Garantir a responsividade de ambas páginas HTML desenvolvidas a fim de adaptá-las para dispositivos com dimensões de menores;  
> 
> * Linguagem Javascript, sendo um conceito novo para o desenvolvedor, tornou a implementação da solução mais desafiadora e empolgante.   

> ### 🚀 **Como Utilizar o Sistema:**
> 
> ⇨ Clone ou baixe este repositório em sua máquina. 
> 
> ⇨ Abra o arquivo **index.html** em um navegador moderno.    
>   
> ⇨ Preencha o formulário com os dados do usuário e clique no botão **"Submit"** para os dados serem salvos no localStorage:  
> 
> <img align="center" src="assets/know_how-create-page1.png" alt="know_how-create-page1" width="750">  
> 
>  ------------------------------------------------------------------------------------------------
> 
> ⇨ Surgirá uma caixa de diálogo apontando que a operação foi concluída com sucesso!
>
> <img align="center" src="assets/know_how-create-page2.png" alt="know_how-create-page2" width="750">  
>  
>  ------------------------------------------------------------------------------------------------
> 
> ⇨ Através do campo "National ID" do formulário é feito uma verificação no localStorage e, caso o usuário já esteja cadastrado, surge o pop-up com a opção de **atualizar** o registro em que deverá optar por confirmar ou negar: 
>
> <img align="center" src="assets/know_how-create-page3.png" alt="know_how-create-page3" width="750">  
>
>  ------------------------------------------------------------------------------------------------
> 
> ⇨ Para a leitura dos dados clique no ícone localizado no canto superior direito da tela:  
>  
> <img align="center" src="assets/know_how-read_data-page1.png" alt="know_how-read_data-page1" width="750">  
> 
> ------------------------------------------------------------------------------------------------
>
> ⇨ A exibição dos registros será exibida em formato de tabela no centro da página, conforme apontado abaixo:  
>  
> <img align="center" src="assets/know_how-read_data-page2.png" alt="know_how-read_data-page2" width="750">  
>  
> ------------------------------------------------------------------------------------------------
> 
> ⇨ Caso deseje remover os registros salvos, selecione os usuários e confirme no botão "Delete Selected":  
>
> <img align="center" src="assets/know_how-delete_data-page1.png" alt="know_how-delete_data-page1" width="750">  
> ------------------------------------------------------------------------------------------------