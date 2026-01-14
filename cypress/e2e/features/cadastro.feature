Feature: Cadastro de usuário
  Scenario: Cadastro com sucesso
    Given que estou na página inicial
    When eu clico em "Registrar"
    And preencho os dados de cadastro com email "gemini@teste.com", nome "Usuário Teste" e senha "123456"
    And ativo a opção de criar conta com saldo
    And clico no botão final de cadastrar
    Then o cadastro deve ser realizado com sucesso