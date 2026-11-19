# 🦉 Katch — Segurança Infantil, Monitoramento Familiar e Rotina Diária

> *"Karla observa, cuida e avisa!"*

Aplicação web **mobile-first** desenvolvida com **React**, **TypeScript**, **Tailwind CSS**, **Lucide Icons** e **Context API com persistência no `localStorage`**.

---

## 🎨 Design System & Identidade Visual

### Cores Principais
- **`katch-cream` (`#FDF8F2`):** Fundo acolhedor e leve
- **`katch-gold` (`#F5B82E`):** Destaques, botões primários e óculos da mascote Karla
- **`katch-forest` (`#1B5E3A`):** Badges de segurança, status concluído e escudo
- **`katch-brown` (`#4A3525`):** Tipografia principal, títulos e alto contraste amigável

### Mascote Karla (`<KarlaMascot />`)
A mascote é uma corujinha amigável com óculos redondos amarelos e uma estrelinha dourada na cabeça. O componente SVG artesanal suporta 4 expressões:
1. `welcome`: Segurando celular inteligente e acenando com entusiasmo.
2. `peeking`: Espiando curiosa com olhos atentos sobre a borda.
3. `heart`: Abraçando carinhosamente um coração dourado com olhinhos felizes.
4. `shield`: Segurando com orgulho o escudo de proteção verde Katch.

---

## 📱 Fluxo de Telas Implementado

1. **Tela 01 — Splash / Onboarding (`WelcomeScreen`):**
   - Logo Katch, tagline *"Karla observa, cuida e avisa!"*, ilustração da Karla e botão primário **"COMEÇAR"**.
2. **Tela 02 — Autenticação (`LoginScreen`):**
   - Topo *"Monitorar • Alertar • Cuidar"*, inputs com toggle de visualização de senha, login rápido de demonstração (1 clique) e alternância para cadastro.
3. **Tela 03 — Seleção de Perfil (`ProfileSelectScreen`):**
   - Cards interativos: **"Sou responsável"** (`role = 'parent'`) e **"Sou filho(a)"** (`role = 'child'`).
   - Rodapé com modal interativo *"Precisa de ajuda? Fale com a Karla 💛"*.
4. **Tela 04 — Painel do Responsável (`ParentDashboardScreen`):**
   - Indicador de status verde *"Tudo tranquilo por aqui!"*.
   - Resumos dinâmicos: Crianças conectadas, rotina de hoje (próxima atividade dinâmica) e alertas.
   - CTA Principal: **"VER MAPA E ATIVIDADES"**.
5. **Tela 05 — Rotina das Crianças (`RoutineScreen`):**
   - Badge de data dinâmica, barra de progresso em tempo real, cálculo automático da próxima atividade, confetes ao finalizar 100%, e modal com botão `+` para adicionar novas atividades.
6. **Tela 06 — Configurações (`SettingsScreen`):**
   - Meu perfil, perfis das crianças, toggles de notificação, privacidade e botão **"SALVAR PREFERÊNCIAS"** com toast de confirmação.
7. **Tela Complementar — Mapa Seguro (`MapSafetyScreen`):**
   - Visualização de mapa simulado com radar de GPS ao vivo, zonas seguras (Escola e Casa), simulação de check-in e teste de botão SOS.

---

## 🚀 Como Executar

```bash
cd katch
npm install
npm run dev
```

Acesse no navegador: `http://localhost:5173/`
Container mobile-first centrado na tela (`max-w-[430px]`) simulando um app nativo em dispositivos móveis ou desktop.
