# Plano de Estudo Detalhado — Cálculo 3

Observações de uso:
- As páginas indicadas abaixo são, por padrão, as páginas do arquivo PDF local. No Stewart, quando a página impressa do livro ficou clara pelo sumário, ela aparece junto.
- `Guidorizzi Vol. 4` não é aplicável à ementa desta disciplina: o arquivo disponível é o volume de séries e EDOs, não o volume de cálculo vetorial.
- Quando eu digo que um livro é “melhor” em certo tópico, o critério é: Stewart costuma ser melhor para visualização e intuição geométrica; Guidorizzi Vol. 3 costuma ser melhor para definição formal, hipóteses e teoremas.

## 1.1 Integral Dupla. Conceito e propriedades básicas

### Onde estudar
- Stewart: cap. 15, §15.1 (p. 958 do livro; PDF p. 438).
- Guidorizzi Vol. 3: cap. 2, §§2.1–2.5 (PDF pp. 67–83).
- Guidorizzi Vol. 4: não se aplica.
- Melhor apoio: Guidorizzi para definição e propriedades; Stewart para a interpretação geométrica como volume.

### Conceito
Integral dupla é a extensão da integral definida para funções de duas variáveis sobre uma região do plano. Geometricamente, se `f(x,y) >= 0`, `∬_D f(x,y) dA` mede o volume sob a superfície `z = f(x,y)` e acima da região `D`. Se `f` assume sinais, a integral representa volume assinado: a parte acima do plano `z=0` entra com sinal positivo e a parte abaixo com sinal negativo.

### Fórmulas
- Soma de Riemann: `∬_D f(x,y) dA = lim ΣΣ f(x_i*, y_j*) ΔA`, onde `ΔA = Δx Δy`.
- Em retângulo `R = [a,b] x [c,d]`: `∬_R f(x,y) dA`.
- Interpretação geométrica: `V = ∬_D f(x,y) dA`, para `f >= 0`.
- Linearidade: `∬_D (af + bg) dA = a ∬_D f dA + b ∬_D g dA`.
- Monotonicidade: se `f <= g`, então `∬_D f dA <= ∬_D g dA`.
- Valor médio: `f_med = (1/A(D)) ∬_D f dA`, onde `A(D)` é a área de `D`.

Variáveis:
- `D` ou `R`: região de integração no plano.
- `f(x,y)`: função integranda.
- `dA`: elemento de área.
- `ΔA`: pequena área usada na soma de Riemann.

### Passo a passo
1. Identifique a região `D` e faça um esboço.
2. Verifique se a integral representa volume, massa, média ou outra grandeza.
3. Escolha uma descrição adequada da região.
4. Monte a integral dupla com o integrando correto.
5. Se a conta direta for ruim, passe para integral iterada, mudança de variável ou polares.
6. No fim, confira sinal, unidade e plausibilidade do resultado.

### Erros comuns
- Integrar sem desenhar a região.
- Tratar `dA` como detalhe simbólico e esquecer o domínio.
- Perder o sentido de volume assinado quando `f` muda de sinal.
- Confundir área da base com valor da integral.

### Exercícios recomendados
- Guidorizzi Vol. 3: exs. 1, 3 e 5 da seção 2.3 (PDF p. 75).
- Stewart: exs. 1, 3 e 9 da seção 15.1 (PDF p. 448; ímpares com resposta).
- Stewart: exs. 27, 29 e 31 da seção 15.1 (PDF p. 449; ímpares com resposta).

## 1.2 Integral Iterada. Inversão da ordem de integração

### Onde estudar
- Stewart: cap. 15, §§15.1–15.2 (pp. 958 e 970; PDF pp. 438 e 450).
- Guidorizzi Vol. 3: cap. 3, §3.1 e Apêndice 1, §A1.2 (PDF p. 84 e apêndice correspondente).
- Guidorizzi Vol. 4: não se aplica.
- Melhor apoio: Stewart para regiões tipo I/tipo II e troca de ordem; Guidorizzi para o Teorema de Fubini.

### Conceito
Integral iterada é a forma prática de calcular uma integral dupla fazendo duas integrais de uma variável, uma depois da outra. Inverter a ordem de integração significa reescrever a mesma região com os limites trocados, escolhendo primeiro `dx` e depois `dy`, ou o contrário. Isso é essencial quando uma ordem gera conta difícil e a outra simplifica.

### Fórmulas
- Teorema de Fubini em retângulo: `∬_R f(x,y) dA = ∫_a^b ∫_c^d f(x,y) dy dx = ∫_c^d ∫_a^b f(x,y) dx dy`.
- Região tipo I: `D = {(x,y): a <= x <= b, g1(x) <= y <= g2(x)}`  
  `∬_D f dA = ∫_a^b ∫_{g1(x)}^{g2(x)} f(x,y) dy dx`.
- Região tipo II: `D = {(x,y): c <= y <= d, h1(y) <= x <= h2(y)}`  
  `∬_D f dA = ∫_c^d ∫_{h1(y)}^{h2(y)} f(x,y) dx dy`.

Variáveis:
- `g1, g2, h1, h2`: curvas de fronteira.
- `dx dy` ou `dy dx`: ordem de integração.

### Passo a passo
1. Desenhe a região.
2. Descreva a região na ordem original.
3. Se for inverter, redescreva a mesma região “cortando” horizontalmente em vez de verticalmente, ou vice-versa.
4. Ajuste os limites internos e externos.
5. Reescreva a integral com a nova ordem.
6. Resolva pela ordem que produza primitivas mais simples.

### Erros comuns
- Trocar a ordem e manter os limites antigos.
- Não redesenhar a região antes de inverter.
- Esquecer que os limites internos dependem da variável externa.
- Tentar usar uma única integral quando a região precisa ser quebrada em duas partes.

### Exercícios recomendados
- Guidorizzi Vol. 3: exs. 1, 3 e 5 da seção 3.1 (PDF p. 114).
- Stewart: exs. 1, 3 e 5 da seção 15.2 (PDF p. 457; ímpares com resposta).
- Stewart: exs. 33, 35 e 37 da seção 15.2 (PDF p. 458; ímpares com resposta).

## 1.3 Integral dupla imprópria

### Onde estudar
- Stewart: cap. 15, §15.4, especialmente o bloco final sobre integrais em `R^2` e densidades de probabilidade (p. 986; PDF p. 466, com menções explícitas a integral imprópria nas pp. PDF 473–474).
- Guidorizzi Vol. 3: não localizei tratamento explícito deste item; o volume trabalha principalmente domínios limitados.
- Guidorizzi Vol. 4: não se aplica.
- Melhor apoio: Stewart, porque o tema aparece de forma direta.

### Conceito
Uma integral dupla é imprópria quando a região é ilimitada ou quando o integrando explode em algum ponto da região. A ideia é sempre a mesma das integrais impróprias de uma variável: substituir o problema por uma família de integrais próprias e tomar limite. O ponto central não é “fazer conta”, e sim verificar se o limite existe.

### Fórmulas
- Em região ilimitada `D`: `∬_D f dA = lim_{n->∞} ∬_{D_n} f dA`, onde `D_n` cresce e cobre `D`.
- Em todo o plano: `∬_{R^2} f dA = lim_{R->∞} ∬_{x^2+y^2<=R^2} f dA`, se o limite existir.
- Se houver singularidade em `P`: exclui-se uma vizinhança de `P` e toma-se o limite quando o raio tende a zero.

Variáveis:
- `D_n`: região limitada aproximando `D`.
- `R`: raio da região de truncamento.

### Passo a passo
1. Descubra por que a integral é imprópria: região infinita ou singularidade.
2. Escolha uma sequência natural de regiões limitadas `D_n`.
3. Calcule `∬_{D_n} f dA`.
4. Tome o limite.
5. Verifique se o valor independe da forma razoável de truncar a região.
6. Se houver simetria radial, polares quase sempre ajudam.

### Erros comuns
- Escrever `∬_{R^2}` e calcular como se fosse integral própria.
- Tomar um limite sem justificar a aproximação da região.
- Ignorar divergência por crescimento lento.
- Assumir convergência só porque o integrando “parece pequeno”.

### Exercícios recomendados
- Stewart: ex. 15.3.49, 15.3.51 e 15.4.25 (PDF pp. 464 e 474; ímpares com resposta).
- Stewart: ex. 15.4.47, 15.4.49 e 15.4.51 (PDF p. 474; ímpares com resposta).
- Stewart: ex. 15.4.53 e 15.4.55 (PDF p. 475; ímpares com resposta).

## 1.4 Mudança de variável em integral dupla

### Onde estudar
- Stewart: cap. 15, §15.3 (p. 980; PDF p. 460).
- Guidorizzi Vol. 3: cap. 4, §§4.1–4.2 (PDF pp. 121–149; início útil em p. 125).
- Guidorizzi Vol. 4: não se aplica.
- Melhor apoio: Guidorizzi para jacobiano e hipóteses; Stewart para aplicações rápidas.

### Conceito
Mudança de variável serve para trocar coordenadas difíceis por coordenadas mais naturais para a região e para o integrando. O preço dessa troca é o jacobiano, que corrige a deformação de área causada pela transformação. Em termos geométricos, o jacobiano mede o fator local de expansão/contração de área.

### Fórmulas
- Se `x = x(u,v)` e `y = y(u,v)`, então  
  `∬_D f(x,y) dA = ∬_G f(x(u,v), y(u,v)) |J(u,v)| du dv`.
- Jacobiano: `J(u,v) = ∂(x,y)/∂(u,v) = x_u y_v - x_v y_u`.

Variáveis:
- `G`: região no plano `(u,v)`.
- `D`: imagem de `G` no plano `(x,y)`.
- `|J|`: fator de escala de área.

### Passo a passo
1. Identifique uma transformação que simplifique curvas de fronteira ou o integrando.
2. Escreva `x` e `y` em função de `u` e `v`.
3. Calcule o jacobiano.
4. Reescreva a região em termos de `u` e `v`.
5. Substitua o integrando e multiplique por `|J|`.
6. Integre na nova região.

### Erros comuns
- Esquecer o valor absoluto do jacobiano.
- Trocar as fórmulas mas manter a região antiga.
- Escolher uma transformação que complica a região.
- Confundir `∂(x,y)/∂(u,v)` com `∂(u,v)/∂(x,y)`.

### Exercícios recomendados
- Guidorizzi Vol. 3: exs. 1, 3 e 5 da seção 4.2 (PDF p. 149).
- Stewart: exs. 1, 3 e 7 da seção 15.3 (PDF p. 464; ímpares com resposta).
- Stewart: exs. 17, 19 e 21 da seção 15.3 (PDF p. 465; ímpares com resposta).

## 1.5 Integral dupla em coordenadas polares

### Onde estudar
- Stewart: cap. 15, §15.3 (p. 980; PDF p. 460).
- Guidorizzi Vol. 3: cap. 4, §4.2, com aplicações onde a troca natural é polar (PDF p. 125 em diante).
- Guidorizzi Vol. 4: não se aplica.
- Melhor apoio: Stewart, porque o tratamento é mais direto e visual.

### Conceito
Coordenadas polares são a mudança de variável padrão quando a região envolve círculos, discos, setores e expressões com `x^2+y^2`. Em vez de localizar um ponto por projeções nos eixos, localizamos por distância à origem e ângulo. Isso costuma transformar fronteiras curvas em limites constantes simples.

### Fórmulas
- `x = r cos(theta)`, `y = r sen(theta)`.
- `x^2 + y^2 = r^2`.
- `dA = r dr dtheta`.
- Integral em polares: `∬_D f(x,y) dA = ∬_{D*} f(r cos theta, r sen theta) r dr dtheta`.

Variáveis:
- `r >= 0`: distância à origem.
- `theta`: ângulo polar.
- `D*`: região correspondente no plano polar.

### Passo a passo
1. Verifique se a região é circular, anular ou setorial.
2. Converta o integrando usando `x = r cos theta`, `y = r sen theta`.
3. Reescreva a região em termos de `r` e `theta`.
4. Inclua o fator `r`.
5. Integre primeiro na variável que deixe a conta mais limpa.
6. Confira se os limites angulares cobrem a região uma única vez.

### Erros comuns
- Esquecer o fator `r`.
- Usar limites de `theta` que cobrem só metade da região ou cobrem duas vezes.
- Não converter completamente o integrando.
- Misturar descrição cartesiana com polar no mesmo integrando.

### Exercícios recomendados
- Stewart: exs. 9, 11 e 13 da seção 15.3 (PDF p. 464; ímpares com resposta).
- Stewart: exs. 25, 27 e 29 da seção 15.3 (PDF p. 465; ímpares com resposta).
- Guidorizzi Vol. 3: exs. 7, 9 e 11 da seção 4.2 (PDF p. 149).

## 1.6 Integral Tripla. Mudança de variável em integral tripla

### Onde estudar
- Stewart: cap. 15, §§15.6–15.8 (pp. 999, 1010 e 1016; PDF pp. 479, 490 e 496).
- Guidorizzi Vol. 3: cap. 5, §§5.1–5.5 (PDF pp. 157–191).
- Guidorizzi Vol. 4: não se aplica.
- Melhor apoio: Guidorizzi para a construção formal; Stewart para interpretação geométrica do sólido.

### Conceito
Integral tripla é a extensão da integral para funções de três variáveis sobre sólidos em `R^3`. Ela mede volume, massa, carga, energia acumulada etc. A mudança de variável em integrais triplas segue exatamente a lógica do caso bidimensional, mas agora o jacobiano corrige volume, não área.

### Fórmulas
- Integral tripla: `∭_E f(x,y,z) dV`.
- Regiões simples: `∭_E f dV = ∫∫∫ f(x,y,z) dz dy dx`, ou outra ordem adequada.
- Mudança de variável: `∭_E f(x,y,z) dV = ∭_G f(x(u,v,w), y(u,v,w), z(u,v,w)) |J| du dv dw`.
- Jacobiano 3D: `J = ∂(x,y,z)/∂(u,v,w)`.

Variáveis:
- `E`: sólido no espaço.
- `G`: sólido nas novas coordenadas.
- `dV`: elemento de volume.

### Passo a passo
1. Faça um esboço do sólido e descubra suas superfícies-limite.
2. Escolha a ordem de integração mais natural.
3. Se houver simetria, escolha coordenadas melhores.
4. Descreva o sólido com limites consistentes.
5. Inclua o jacobiano correto.
6. Resolva e confira unidade física.

### Erros comuns
- Escolher uma ordem de integração incompatível com a geometria do sólido.
- Não desenhar as projeções do sólido.
- Errar o jacobiano.
- Perder restrições como `z >= 0` ou “dentro da esfera e fora do cone”.

### Exercícios recomendados
- Guidorizzi Vol. 3: exs. 1, 3 e 5 da seção 5.4 (PDF p. 169).
- Stewart: exs. 1, 3 e 5 da seção 15.6 (PDF p. 488; ímpares com resposta).
- Stewart: exs. 15, 17 e 19 da seção 15.6 (PDF p. 489; ímpares com resposta).

## 1.7 Integral tripla em coordenadas cilíndricas e esféricas

### Onde estudar
- Stewart: cap. 15, §§15.7–15.8 (pp. 1010 e 1016; PDF pp. 490 e 496).
- Guidorizzi Vol. 3: cap. 5, §§5.5–5.6 (PDF pp. 172–198).
- Guidorizzi Vol. 4: não se aplica.
- Melhor apoio: Stewart para visualizar sólidos; Guidorizzi para as fórmulas de transformação.

### Conceito
Coordenadas cilíndricas são naturais para sólidos com simetria em torno do eixo `z`, como cilindros e paraboloides de revolução. Coordenadas esféricas são naturais para esferas, cones e sólidos centrados na origem. A principal vantagem é transformar fronteiras complicadas em limites constantes ou simples.

### Fórmulas
- Cilíndricas: `x = r cos(theta)`, `y = r sen(theta)`, `z = z`, `dV = r dr dtheta dz`.
- Esféricas: `x = rho sen(phi) cos(theta)`, `y = rho sen(phi) sen(theta)`, `z = rho cos(phi)`, `dV = rho^2 sen(phi) d rho d phi d theta`.
- Relações úteis: `x^2 + y^2 = r^2` e `x^2 + y^2 + z^2 = rho^2`.

Variáveis:
- `r`: distância ao eixo `z`.
- `theta`: ângulo azimutal.
- `rho`: distância à origem.
- `phi`: ângulo com o eixo `z`.

### Passo a passo
1. Identifique a simetria do sólido.
2. Troque as equações das superfícies para as novas coordenadas.
3. Reescreva completamente a região.
4. Inclua `r` ou `rho^2 sen(phi)` no elemento de volume.
5. Escolha a ordem que simplifica os limites.
6. Verifique se os ângulos percorrem o sólido uma vez só.

### Erros comuns
- Confundir `r` cilíndrico com `rho` esférico.
- Esquecer `sen(phi)` em esféricas.
- Usar limites angulares errados.
- Trocar a fórmula de `z`: em esféricas, `z = rho cos(phi)`.

### Exercícios recomendados
- Guidorizzi Vol. 3: exs. 1, 3 e 5 da seção 5.5 (PDF p. 191).
- Stewart: exs. 1, 3 e 7 da seção 15.7 (PDF p. 494; ímpares com resposta).
- Stewart: exs. 1, 3 e 5 da seção 15.8 (PDF p. 500; ímpares com resposta).

## 1.8 Aplicações: massa, centro de massa e momento de inércia

### Onde estudar
- Stewart: cap. 15, §15.4 e §15.6 (pp. 986 e 999; PDF pp. 466 e 479).
- Guidorizzi Vol. 3: cap. 4, §4.3 e cap. 5, §5.7 (PDF pp. 151 e 199).
- Guidorizzi Vol. 4: não se aplica.
- Melhor apoio: Stewart para interpretação física; Guidorizzi para fórmulas organizadas.

### Conceito
Quando a densidade não é constante, massa, centro de massa e momento de inércia deixam de ser fórmulas elementares e passam a ser integrais. A densidade pesa mais as partes “mais pesadas” do corpo. O centro de massa é o ponto de equilíbrio; o momento de inércia mede resistência à rotação em torno de um eixo.

### Fórmulas
- Lâmina: `m = ∬_D δ(x,y) dA`.
- Momentos da lâmina: `M_x = ∬_D y δ dA`, `M_y = ∬_D x δ dA`.
- Centro de massa da lâmina: `x̄ = M_y/m`, `ȳ = M_x/m`.
- Sólido: `m = ∭_E δ(x,y,z) dV`.
- Centro de massa do sólido: `x̄ = (1/m) ∭_E xδ dV`, análogas para `ȳ`, `z̄`.
- Momento de inércia: `I_x = ∭_E (y^2+z^2)δ dV`, `I_y = ∭_E (x^2+z^2)δ dV`, `I_z = ∭_E (x^2+y^2)δ dV`.

Variáveis:
- `δ`: densidade superficial ou volumétrica.
- `m`: massa total.
- `M_x`, `M_y`: momentos de primeira ordem.
- `I_x`, `I_y`, `I_z`: momentos de inércia.

### Passo a passo
1. Identifique se o objeto é lâmina, fio ou sólido.
2. Escreva a densidade correta.
3. Monte a integral da massa.
4. Monte os momentos ou o momento de inércia.
5. Use simetria antes de calcular: muitas coordenadas do centro já saem por inspeção.
6. Só no final divida pelos fatores corretos.

### Erros comuns
- Usar densidade constante quando o enunciado não permite.
- Trocar `M_x` e `M_y`.
- Ignorar simetria e fazer conta desnecessária.
- Confundir centro geométrico com centro de massa.

### Exercícios recomendados
- Guidorizzi Vol. 3: exs. 1, 3 e 5 da seção 4.3 (PDF p. 155).
- Guidorizzi Vol. 3: exs. 1, 3 e 7 da seção 5.7 (PDF p. 202).
- Stewart: exs. 5, 13 e 21 da seção 15.4 (PDF p. 474; ímpares com resposta).

## 2.1 Caminhos regulares no plano e no espaço

### Onde estudar
- Stewart: cap. 13, §§13.1–13.3 (pp. 822, 829 e 835; PDF pp. 302, 309 e 315) e cap. 16, §16.2 (p. 1045; PDF p. 525).
- Guidorizzi Vol. 3: cap. 6, §§6.1–6.4 (PDF pp. 205–223).
- Guidorizzi Vol. 4: não se aplica.
- Melhor apoio: Stewart para curvas parametrizadas; Guidorizzi para a noção usada em integrais de linha.

### Conceito
Um caminho é uma curva parametrizada `γ(t)`. Ele é regular quando sua derivada não zera no intervalo relevante, isto é, quando o vetor tangente existe e não desaparece. Em cálculo vetorial, isso importa porque integrais de linha dependem de `γ'(t)` e da orientação da curva.

### Fórmulas
- Caminho: `γ:[a,b] -> R^n`, `γ(t) = (x(t), y(t))` ou `γ(t) = (x(t), y(t), z(t))`.
- Regularidade: `γ'(t) != 0`.
- Comprimento de arco: `L = ∫_a^b |γ'(t)| dt`.
- Tangente unitária: `T(t) = γ'(t)/|γ'(t)|`, se `γ'(t) != 0`.

Variáveis:
- `t`: parâmetro.
- `γ'(t)`: vetor velocidade/tangente.
- `L`: comprimento da curva.

### Passo a passo
1. Parametrize a curva.
2. Derive `γ(t)`.
3. Verifique onde `γ'(t)=0`; esses pontos quebram regularidade.
4. Determine orientação e intervalo do parâmetro.
5. Se necessário, quebre a curva em trechos regulares.

### Erros comuns
- Achar que qualquer parametrização serve sem checar `γ'(t)`.
- Esquecer a orientação do caminho.
- Parametrizar uma curva fechada e não voltar ao ponto inicial.
- Misturar domínio do parâmetro com coordenadas geométricas.

### Exercícios recomendados
- Stewart: exs. 3, 5 e 7 da seção 13.1 (PDF p. 307; ímpares com resposta).
- Stewart: exs. 17, 19 e 21 da seção 13.2 (PDF p. 313; ímpares com resposta).
- Guidorizzi Vol. 3: exs. 1, 3 e 5 da seção 6.1 (PDF p. 210).

## 2.2 Integral de linha. Conceito e propriedades básicas

### Onde estudar
- Stewart: cap. 16, §16.2 (p. 1045; PDF p. 525).
- Guidorizzi Vol. 3: cap. 6, §§6.1–6.4 (PDF pp. 205–223).
- Guidorizzi Vol. 4: não se aplica.
- Melhor apoio: Stewart para distinguir integral escalar e vetorial; Guidorizzi para definição com precisão.

### Conceito
Integral de linha soma contribuições ao longo de uma curva, não sobre uma região. Há dois tipos principais: `∫_C f ds`, que soma uma função escalar ao longo do comprimento da curva, e `∫_C F·dr`, que soma a componente tangencial de um campo vetorial. A primeira mede coisas como massa de fio; a segunda mede trabalho.

### Fórmulas
- Integral escalar: `∫_C f ds = ∫_a^b f(γ(t)) |γ'(t)| dt`.
- Integral vetorial: `∫_C F·dr = ∫_a^b F(γ(t))·γ'(t) dt`.
- Se `γ(t) = (x(t), y(t))`, então `dr = (x'(t), y'(t)) dt`.
- Em notação diferencial no plano: `∫_C P dx + Q dy`.

Variáveis:
- `C`: curva orientada.
- `ds`: elemento de comprimento de arco.
- `F = (P,Q)` ou `(P,Q,R)`: campo vetorial.

### Passo a passo
1. Parametrize a curva com a orientação correta.
2. Calcule `γ'(t)`.
3. Substitua `x(t), y(t), z(t)` no integrando.
4. Use `|γ'(t)|` se a integral for escalar; use produto escalar se for vetorial.
5. Integre no intervalo do parâmetro.
6. Revise sinal e unidade.

### Erros comuns
- Usar `|γ'(t)|` em integral de trabalho.
- Esquecer a orientação da curva.
- Parametrizar a curva certa com intervalo errado.
- Trocar `ds` por `dt`.

### Exercícios recomendados
- Guidorizzi Vol. 3: exs. 1, 3 e 5 da seção 6.1 (PDF p. 210).
- Guidorizzi Vol. 3: exs. 1, 3 e 5 da seção 6.4 (PDF p. 222).
- Stewart: exs. 1, 3 e 5 da seção 16.2 (PDF p. 534; ímpares com resposta).

## 2.3 O conceito de trabalho e o conceito de massa

### Onde estudar
- Stewart: cap. 16, §16.2 e aplicações do cap. 15, §15.4 (PDF pp. 525 e 466).
- Guidorizzi Vol. 3: cap. 6, §§6.1 e 6.5 (PDF pp. 205 e 224).
- Guidorizzi Vol. 4: não se aplica.
- Melhor apoio: Guidorizzi para trabalho e massa linear; Stewart para interpretação física.

### Conceito
Se `F` é um campo de forças e uma partícula percorre `C`, o trabalho mede quanto da força atua na direção do movimento ao longo do percurso. Se um fio tem densidade linear variável, a massa total é a soma da densidade ao longo do comprimento. Os dois conceitos usam integrais de linha, mas uma é vetorial e a outra é escalar.

### Fórmulas
- Trabalho: `W = ∫_C F·dr`.
- Massa de fio: `m = ∫_C ρ ds`.
- Se `ρ = ρ(x,y,z)`, então `m = ∫_a^b ρ(γ(t)) |γ'(t)| dt`.

Variáveis:
- `W`: trabalho.
- `ρ`: densidade linear.
- `m`: massa do fio.

### Passo a passo
1. Identifique se o problema é de força/trabalho ou de densidade/massa.
2. Parametrize a curva.
3. Para trabalho, calcule `F(γ(t))·γ'(t)`.
4. Para massa, calcule `ρ(γ(t))|γ'(t)|`.
5. Integre no intervalo correto.
6. Interprete o sinal do resultado: trabalho pode ser negativo; massa, não.

### Erros comuns
- Tratar massa de fio com integral vetorial.
- Esquecer que trabalho depende da orientação.
- Não substituir a densidade ao longo da curva.
- Perder o módulo de `γ'(t)` na massa.

### Exercícios recomendados
- Guidorizzi Vol. 3: exs. 7, 9 e 11 da seção 6.1 (PDF p. 210).
- Guidorizzi Vol. 3: exs. 1, 3 e 5 da seção 6.5 (PDF p. 228).
- Stewart: exs. 11, 13 e 15 da seção 16.2 (PDF p. 534; ímpares com resposta).

## 2.4 Campos conservativos

### Onde estudar
- Stewart: cap. 16, §§16.3 e 16.5 (pp. 1056 e 1073; PDF pp. 536 e 553).
- Guidorizzi Vol. 3: cap. 7, §§7.1–7.5 (PDF pp. 230–244).
- Guidorizzi Vol. 4: não se aplica.
- Melhor apoio: Guidorizzi para condições necessárias e suficientes; Stewart para o teorema fundamental da integral de linha.

### Conceito
Um campo conservativo é um campo que deriva de um potencial escalar `φ`. Nesses campos, a integral de linha depende só do ponto inicial e do final, não do caminho. Fisicamente, significa que o trabalho em percurso fechado é zero.

### Fórmulas
- Campo conservativo: `F = ∇φ`.
- Teorema fundamental da integral de linha: `∫_C F·dr = φ(B) - φ(A)`.
- Em curva fechada: `∮_C F·dr = 0`.
- Critério no plano: se `F=(P,Q)` e `P_y = Q_x` em região simplesmente conexa, então `F` é conservativo.
- No espaço: se `curl F = 0` em região simplesmente conexa, então `F` é conservativo.

Variáveis:
- `φ`: potencial.
- `A`, `B`: extremos do caminho.
- `curl F`: rotacional.

### Passo a passo
1. Verifique o domínio do campo.
2. Teste a condição `P_y = Q_x` ou `curl F = 0`.
3. Se passar, tente construir `φ` integrando uma componente.
4. Ajuste a “constante” comparando com as outras componentes.
5. Use `φ(B)-φ(A)` para calcular a integral.

### Erros comuns
- Concluir conservatividade sem olhar o domínio.
- Integrar uma componente e não ajustar com as demais.
- Esquecer que região não simplesmente conexa pode invalidar o critério.
- Calcular integral de linha longa quando bastava achar o potencial.

### Exercícios recomendados
- Guidorizzi Vol. 3: exs. 1, 3 e 5 da seção 7.1 (PDF p. 232).
- Guidorizzi Vol. 3: exs. 1, 3 e 5 da seção 7.3 (PDF p. 240).
- Stewart: exs. 1, 3 e 5 da seção 16.3 (PDF p. 544; ímpares com resposta).

## 2.5 O Teorema de Green no plano

### Onde estudar
- Stewart: cap. 16, §16.4 (p. 1066; PDF p. 546).
- Guidorizzi Vol. 3: cap. 8, §§8.1–8.4 (PDF pp. 262–285).
- Guidorizzi Vol. 4: não se aplica.
- Melhor apoio: Guidorizzi para versões circulação/fluxo; Stewart para aplicações rápidas.

### Conceito
O Teorema de Green relaciona uma integral de linha ao longo da fronteira de uma região plana com uma integral dupla sobre a região interna. Ele é a ponte entre comportamento “na borda” e comportamento “no interior”. Na prática, converte cálculo de circulação ou fluxo em uma integral dupla, ou faz o caminho inverso.

### Fórmulas
- Forma de circulação: `∮_C P dx + Q dy = ∬_D (Q_x - P_y) dA`.
- Forma de fluxo: `∮_C F·n ds = ∬_D div F dA`.

Variáveis:
- `C`: fronteira orientada positivamente (anti-horário).
- `D`: região limitada por `C`.
- `F=(P,Q)`.

### Passo a passo
1. Confirme que `C` é curva fechada simples e positivamente orientada.
2. Identifique se o problema é circulação ou fluxo.
3. Calcule as derivadas parciais necessárias.
4. Monte a integral dupla em `D`.
5. Se a região for complicada, use mudança de ordem ou polares.

### Erros comuns
- Usar orientação horária sem corrigir o sinal.
- Trocar `Q_x - P_y` por `P_x + Q_y`.
- Aplicar Green em curva não fechada.
- Não perceber quando Green simplifica muito a conta.

### Exercícios recomendados
- Guidorizzi Vol. 3: exs. 1, 3 e 5 da seção 8.1 (PDF p. 265).
- Guidorizzi Vol. 3: exs. 1, 3 e 5 da seção 8.2 (PDF p. 273).
- Stewart: exs. 1, 3 e 5 da seção 16.4 (PDF p. 551; ímpares com resposta).

## 3.1 Superfícies parametrizadas. Orientação

### Onde estudar
- Stewart: cap. 16, §16.6 (p. 1081; PDF p. 561).
- Guidorizzi Vol. 3: cap. 9, §§9.1–9.2 (PDF pp. 286–292).
- Guidorizzi Vol. 4: não se aplica.
- Melhor apoio: Stewart para intuição geométrica; Guidorizzi para plano tangente e regularidade.

### Conceito
Superfície parametrizada é uma aplicação `σ(u,v)` cujo valor é um ponto do espaço. Em vez de enxergar a superfície por uma equação implícita, você a constrói com dois parâmetros. A orientação é a escolha consistente de uma normal unitária; ela importa porque fluxo e os teoremas de Gauss/Stokes dependem do lado escolhido.

### Fórmulas
- Parametrização: `σ(u,v) = (x(u,v), y(u,v), z(u,v))`.
- Vetores tangentes: `σ_u`, `σ_v`.
- Normal: `N = σ_u × σ_v`.
- Superfície regular: `σ_u × σ_v != 0`.
- Normal unitária: `n = N/|N|`.

Variáveis:
- `(u,v)`: parâmetros.
- `N`: normal orientada.

### Passo a passo
1. Escolha parâmetros naturais para a superfície.
2. Escreva `σ(u,v)`.
3. Calcule `σ_u` e `σ_v`.
4. Faça o produto vetorial.
5. Verifique regularidade e defina a orientação.
6. Compare a orientação escolhida com a do enunciado.

### Erros comuns
- Parametrizar sem controlar o domínio dos parâmetros.
- Esquecer que `σ_u × σ_v` e `σ_v × σ_u` têm sinais opostos.
- Ignorar a orientação pedida.
- Não testar se a parametrização é regular.

### Exercícios recomendados
- Guidorizzi Vol. 3: exs. 1, 2 e 4 da seção 9.1 (PDF p. 290).
- Guidorizzi Vol. 3: exs. 1, 2 e 3 da seção 9.2 (PDF p. 292).
- Stewart: exs. 1, 3 e 5 da seção 16.6 (PDF p. 571; ímpares com resposta).

## 3.2 Área e Integral de Superfície

### Onde estudar
- Stewart: cap. 15, §15.5 e cap. 16, §§16.6–16.7 (pp. 996, 1081 e 1093; PDF pp. 476, 561 e 573).
- Guidorizzi Vol. 3: cap. 9, §§9.3–9.4 (PDF pp. 293–305).
- Guidorizzi Vol. 4: não se aplica.
- Melhor apoio: Guidorizzi para a fórmula geral; Stewart para exemplos de área e fluxo.

### Conceito
Área de superfície é obtida aproximando a superfície por pequenos paralelogramos tangentes. Integral de superfície de função escalar soma valores distribuídos sobre uma superfície, ponderados por pequenos elementos de área. É o análogo superficial da integral dupla em uma região plana.

### Fórmulas
- Área: `A(S) = ∬_G |σ_u × σ_v| du dv`.
- Se `S` é gráfico `z=g(x,y)`, então `A(S)= ∬_D sqrt(1+g_x^2+g_y^2) dA`.
- Integral escalar de superfície: `∬_S f dS = ∬_G f(σ(u,v)) |σ_u × σ_v| du dv`.
- Fluxo: `∬_S F·n dS = ∬_G F(σ(u,v))·(σ_u × σ_v) du dv` para orientação compatível.

Variáveis:
- `dS`: elemento de área superficial.
- `S`: superfície.

### Passo a passo
1. Parametrize a superfície.
2. Calcule `σ_u × σ_v`.
3. Para área, use só `|σ_u × σ_v|`.
4. Para integral escalar, substitua `f(σ(u,v))`.
5. Para fluxo, use o produto com `σ_u × σ_v`.
6. Integre no domínio paramétrico.

### Erros comuns
- Confundir integral escalar com fluxo.
- Esquecer o módulo na área.
- Usar normal com orientação errada no fluxo.
- Parametrizar só parte da superfície.

### Exercícios recomendados
- Guidorizzi Vol. 3: exs. 1, 3 e 5 da seção 9.3 (PDF p. 297).
- Guidorizzi Vol. 3: exs. 1, 3 e 5 da seção 9.4 (PDF p. 305).
- Stewart: exs. 1, 3 e 5 da seção 16.7 (PDF p. 582; ímpares com resposta).

## 3.3 Integral de superfície em coordenadas cilíndricas e esféricas

### Onde estudar
- Stewart: cap. 16, §§16.6–16.7 em conjunto com cap. 15, §§15.7–15.8 (PDF pp. 561, 573, 490 e 496).
- Guidorizzi Vol. 3: cap. 9, §9.4 em conjunto com cap. 5, §§5.5–5.6 (PDF pp. 301, 172 e 192).
- Guidorizzi Vol. 4: não se aplica.
- Melhor apoio: Stewart para parametrizações-padrão; Guidorizzi para fazer a conta de modo mais sistemático.

### Conceito
Não existe uma “nova teoria” separada aqui: o que se faz é escolher parametrizações cilíndricas ou esféricas para a superfície e aplicar a fórmula geral da integral de superfície. Em superfícies de revolução, esferas e cilindros, essa escolha torna a normal e o elemento de área muito mais simples.

### Fórmulas
- Cilindro de raio `a`: `σ(theta,z) = (a cos theta, a sen theta, z)`.
- Esfera de raio `R`: `σ(theta,phi) = (R sen phi cos theta, R sen phi sen theta, R cos phi)`.
- Em qualquer caso: `dS = |σ_u × σ_v| du dv`.
- Para esfera de raio `R`: `dS = R^2 sen(phi) dphi dtheta`.

Variáveis:
- `theta`, `phi`, `z`: parâmetros adaptados à geometria.

### Passo a passo
1. Escolha a parametrização coerente com a superfície.
2. Calcule `σ_u × σ_v`.
3. Ajuste o domínio dos parâmetros.
4. Substitua o integrando.
5. Integre no domínio paramétrico.

### Erros comuns
- Misturar coordenadas do volume com as da superfície.
- Usar `dV` no lugar de `dS`.
- Escolher domínio angular incompleto.
- Errar o sentido da normal.

### Exercícios recomendados
- Stewart: exs. 9, 11 e 13 da seção 16.7 (PDF p. 582; ímpares com resposta).
- Guidorizzi Vol. 3: exs. 1, 3 e 5 da seção 9.4 (PDF p. 305).
- Guidorizzi Vol. 3: exs. 1 e 3 da seção 9.3 + ex. 1 da seção 9.4 (PDF pp. 297 e 305).

## 3.4 Teorema da Divergência de Gauss

### Onde estudar
- Stewart: cap. 16, §16.9 (p. 1110; PDF p. 590).
- Guidorizzi Vol. 3: cap. 10, §§10.1–10.3 (PDF pp. 307–342).
- Guidorizzi Vol. 4: não se aplica.
- Melhor apoio: Guidorizzi para fluxo e hipóteses; Stewart para a visão unificada do cálculo vetorial.

### Conceito
O Teorema da Divergência transforma o fluxo total que sai de uma superfície fechada na soma, no interior do sólido, das fontes e sorvedouros do campo. O divergente mede a taxa local de “saída líquida”; a integral tripla soma esse efeito em todo o volume.

### Fórmulas
- `∬_S F·n dS = ∭_E div F dV`, com `S = ∂E` orientada para fora.
- `div F = P_x + Q_y + R_z`, para `F=(P,Q,R)`.

Variáveis:
- `E`: sólido.
- `S`: fronteira de `E`.
- `n`: normal exterior.

### Passo a passo
1. Verifique se a superfície é fechada e orientada para fora.
2. Calcule `div F`.
3. Descreva o sólido `E`.
4. Monte a integral tripla.
5. Se necessário, use cilíndricas ou esféricas.
6. Se o problema pedir fluxo direto e a superfície for complicada, prefira Gauss.

### Erros comuns
- Aplicar Gauss em superfície aberta.
- Esquecer a orientação exterior.
- Calcular rotacional em vez de divergente.
- Não fechar artificialmente a superfície quando isso seria útil.

### Exercícios recomendados
- Guidorizzi Vol. 3: exs. 1, 3 e 5 da seção 10.1 (PDF p. 318).
- Guidorizzi Vol. 3: exs. 1, 3 e 5 da seção 10.2 (PDF p. 330).
- Stewart: exs. 1, 3 e 5 da seção 16.9 (PDF p. 594; ímpares com resposta).

## 3.5 Teorema de Stokes

### Onde estudar
- Stewart: cap. 16, §16.8 (p. 1104; PDF p. 584).
- Guidorizzi Vol. 3: cap. 11, §11.1 (PDF p. 343).
- Guidorizzi Vol. 4: não se aplica.
- Melhor apoio: Stewart para interpretação via circulação/rotacional; Guidorizzi para a formulação matemática enxuta.

### Conceito
O Teorema de Stokes relaciona a circulação de um campo ao longo da borda de uma superfície com o fluxo do rotacional através da própria superfície. É a versão espacial do Teorema de Green. A ideia geométrica é: o rotacional mede tendência local de giro, e Stokes soma esse giro sobre a superfície inteira.

### Fórmulas
- `∮_{∂S} F·dr = ∬_S (curl F)·n dS`.
- `curl F = ∇ × F`.

Variáveis:
- `S`: superfície orientada.
- `∂S`: curva de bordo com orientação compatível.
- `n`: normal escolhida.

### Passo a passo
1. Identifique a superfície e sua borda.
2. Escolha a orientação de `S`.
3. Ajuste a orientação de `∂S` pela regra da mão direita.
4. Calcule `curl F`.
5. Escolha entre calcular a integral de linha ou a integral de superfície; use a mais simples.

### Erros comuns
- Usar orientação incompatível entre `S` e `∂S`.
- Esquecer a regra da mão direita.
- Aplicar Stokes em superfície sem borda sem interpretar o que isso implica.
- Parametrizar a superfície errada quando a borda é a mesma e outra superfície seria mais fácil.

### Exercícios recomendados
- Guidorizzi Vol. 3: exs. 1, 3 e 5 da seção 11.1 (PDF p. 357).
- Stewart: exs. 1, 3 e 5 da seção 16.8 (PDF p. 589; ímpares com resposta).
- Stewart: exs. 7, 9 e 13 da seção 16.8 (PDF p. 589; ímpares com resposta).

