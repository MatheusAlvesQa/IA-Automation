Feature: Login de usuário
  Scenario: Login com sucesso
    Given que tenho um usuário cadastrado via comando
    When eu preencho o email "gemini@teste.com" e a senha "123456" na tela de login
    And clico no botão "Acessar"
    Then devo ser redirecionado para a área logada