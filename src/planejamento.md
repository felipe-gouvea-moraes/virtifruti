# Planejamento usuário logado
Vamos validar a área aberta e a área segura

- [x] Consultar o usuário por id
- [x] Criar um endpoint para verificar o cookie e o usuário e retornar seu perfil
- [x] Construir a lógica de verificação de perfil no cliente.
    - Nas páginas da área aberta, consultar o endpoint e se o usuário estiver logado, direciona-lo para a sua respectiva página segura
    - Nas páginas da área fechada, consultar o endpoint e se o usuário não estiver logado, direcioná-lo para a página de login.
    - Nas páginas fechadas, se o usuário estiver logado com o tipo de perfil correto, ficará nela.
    - Nas páginas da área fechada, consultar o endpoint e se o usuário estiver logado com o tipo de perfil errado, direcioná-lo para a home de sua área.