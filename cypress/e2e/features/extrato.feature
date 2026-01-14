Feature: Extrato Bancário
  Como um usuário com saldo em conta
  Quero visualizar o meu extrato
  Para conferir se recebi o bônus de boas-vindas

  Scenario: Verificar saldo inicial de bônus
    Given que tenho um usuário cadastrado via comando
    When eu preencho o email "gemini@teste.com" e a senha "123456" na tela de login
    And clico no botão "Acessar"
    And clico no botão "Extrato"
    Then o saldo exibido deve ser maior ou igual a 1000