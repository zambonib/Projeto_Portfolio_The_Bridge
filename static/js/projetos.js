/* ======================================================= */
/* TRADUÇÕES ESTÁTICAS DA PÁGINA                           */
/* ======================================================= */
const staticTranslations = {
    pt: {
        "btn_back_home": "← Voltar para Home",
        "lbl_tech": "Tecnologias:",
        "lbl_year": "Ano:",
        "lbl_motion": "Motion & Design",
        "footer_dev": "Desenvolvido por Bruno Zamboni",
        "footer_motto": "Desenvolvemos muito além do software",
        "footer_rights": "Todos os direitos reservados a Dalzam 2026",
        "not_found": "Projeto não encontrado",
        "back_start": "Voltar para o Início"
    },
    en: {
        "btn_back_home": "← Back to Home",
        "lbl_tech": "Technologies:",
        "lbl_year": "Year:",
        "lbl_motion": "Motion & Design",
        "footer_dev": "Developed by Bruno Zamboni",
        "footer_motto": "We develop much more than software",
        "footer_rights": "All rights reserved to Dalzam 2026",
        "not_found": "Project not found",
        "back_start": "Back to Start"
    }
};

/* ======================================================= */
/* BANCO DE DADOS DOS PROJETOS (BILÍNGUE)                  */
/* ======================================================= */
const projectsDB = {
    
    'migracao': {
        image: "../static/assets/Migracao_Servidores/Migracao_Servidores.png",
        video: null,
        animation: "../static/assets/Migracao_Servidores/Migracao_Servidores.mp4", 
        
        pt: {
            title: "Modernização de Infraestrutura Crítica – Cloud Migration (AWS)",
            subtitle: "Infraestrutura e Alta Disponibilidade",
            technologies: "AWS (EC2, RDS, VPC), SQL, PowerShell, VMWare",
            year: "2022",
            description: `
            <p><strong>Resumo da Atuação:</strong> Liderança técnica na migração Lift-and-Improve do sistema corporativo de Folha de Pagamento, transacionando de um ambiente On-Premises legado para uma arquitetura de alta disponibilidade na AWS (Amazon Web Services). O projeto eliminou gargalos de performance e riscos físicos, garantindo escalabilidade e segurança para dados sensíveis de RH.</p>
            <p><strong>Principais Entregas e Impactos:</strong></p>
            <p><strong>Arquitetura Cloud e Performance (EC2):</strong> Dimensionamento e provisionamento de instâncias EC2 otimizadas, resultando em um ganho expressivo de performance no processamento da folha (redução de muitas horas no tempo de fechamento) e resolução definitiva de problemas de latência e instabilidade.</p>
            <p><strong>Continuidade de Negócios e Disaster Recovery (DR):</strong> Implementação de uma estratégia robusta de backup automatizado e plano de Disaster Recovery (DR). Elevamos o SLA de disponibilidade do sistema para 99.90%, garantindo a operação mesmo em cenários críticos, algo inexistente no ambiente legado.</p>
            <p><strong>Segurança e Acesso Remoto:</strong> Configuração de Security Groups, VPCs e VPNs para permitir acesso externo seguro e performático para as equipes de RH e gestão, viabilizando o trabalho remoto sem comprometer a integridade dos dados confidenciais.</p>
            <p><strong>Eficiência Operacional:</strong> Eliminação da dependência de hardware físico depreciado, reduzindo custos de manutenção (OpEx vs CapEx) e permitindo escalabilidade elástica de armazenamento e processamento conforme a demanda mensal.</p>
            `
        },
        en: {
            title: "Critical Infrastructure Modernization – Cloud Migration (AWS)",
            subtitle: "Infrastructure and High Availability",
            technologies: "AWS (EC2, RDS, VPC), SQL, PowerShell, VMWare",
            year: "2022",
            description: `
            <p><strong>Role Summary:</strong> Technical leadership in the Lift-and-Improve migration of the corporate Payroll system, transitioning from a legacy On-Premises environment to a high-availability architecture on AWS (Amazon Web Services). The project eliminated performance bottlenecks and physical risks, ensuring scalability and security for sensitive HR data.</p>
            <p><strong>Key Deliverables and Impacts:</strong></p>
            <p><strong>Cloud Architecture and Performance (EC2):</strong> Sizing and provisioning of optimized EC2 instances, resulting in a significant performance gain in payroll processing (reduction of many hours in closing time) and definitive resolution of latency and instability issues.</p>
            <p><strong>Business Continuity and Disaster Recovery (DR):</strong> Implementation of a robust automated backup strategy and Disaster Recovery (DR) plan. We raised the system availability SLA to 99.90%, ensuring operation even in critical scenarios, something non-existent in the legacy environment.</p>
            <p><strong>Security and Remote Access:</strong> Configuration of Security Groups, VPCs, and VPNs to allow secure and performant external access for HR and management teams, enabling remote work without compromising the integrity of confidential data.</p>
            <p><strong>Operational Efficiency:</strong> Elimination of dependency on depreciated physical hardware, reducing maintenance costs (OpEx vs CapEx) and allowing elastic scalability of storage and processing according to monthly demand.</p>
            `
        }
    },

    'email': {
        image: "../static/assets/Migracao/Transformacao_Digital.png",
        video: null,
        animation: null,

        pt: {
            title: "Transformação do Digital Workplace e Unificação de Ecossistema",
            subtitle: "Migração do Google Workspace para Microsoft 365",
            technologies: "Microsoft 365, Exchange, SharePoint, Teams",
            year: "2024",
            description: `
            <p><strong>Resumo da Atuação:</strong> Gestão estratégica e técnica da migração Cross-Platform de toda a suíte de colaboração da empresa. O projeto visou a centralização de ferramentas, compliance corporativo e a implementação do Microsoft 365 como hub único de produtividade, comunicação e gestão documental.</p>
            <p><strong>Principais Entregas e Impactos:</strong></p>
            <p><strong>Migração Complexa de Mensageria e Calendário (Exchange Online):</strong> Execução da migração de caixas postais e agendas com integridade total dos dados. Foco crítico na preservação de históricos de e-mail e reuniões recorrentes, garantindo Zero Downtime na comunicação externa e interna durante a virada.</p>
            <p><strong>Implantação de Cultura Colaborativa (Teams & SharePoint):</strong> Liderança na transição do Google Drive para uma arquitetura estruturada no SharePoint e OneDrive. Implementação do Microsoft Teams não apenas como chat, mas como plataforma central de trabalho, integrando arquivos e fluxos, o que aumentou a governança sobre a informação corporativa.</p>
            <p><strong>Gestão de Licenciamento e Custos:</strong> Análise e definição dos perfis de licenciamento (E3, E5, Business Standard) para otimização de custos (OpEx), garantindo que cada colaborador tivesse as ferramentas adequadas à sua função sem desperdício de budget.</p>
            <p><strong>Adoção e Treinamento (Change Management):</strong> Suporte à mudança cultural dos usuários acostumados à interface Google. Criação de guias e estruturas que facilitaram a adoção das novas ferramentas do pacote Office, minimizando o impacto na produtividade diária.</p>
            `
        },
        en: {
            title: "Digital Workplace Transformation and Ecosystem Unification",
            subtitle: "Migration from Google Workspace to Microsoft 365",
            technologies: "Microsoft 365, Exchange, SharePoint, Teams",
            year: "2024",
            description: `
            <p><strong>Role Summary:</strong> Strategic and technical management of the Cross-Platform migration of the company's entire collaboration suite. The project aimed at centralizing tools, corporate compliance, and implementing Microsoft 365 as a single hub for productivity, communication, and document management.</p>
            <p><strong>Key Deliverables and Impacts:</strong></p>
            <p><strong>Complex Messaging and Calendar Migration (Exchange Online):</strong> Execution of the migration of mailboxes and calendars with full data integrity. Critical focus on preserving email histories and recurring meetings, ensuring Zero Downtime in external and internal communication during the cutover.</p>
            <p><strong>Collaborative Culture Implementation (Teams & SharePoint):</strong> Leadership in the transition from Google Drive to a structured architecture in SharePoint and OneDrive. Implementation of Microsoft Teams not just as a chat, but as a central work platform, integrating files and workflows, which increased governance over corporate information.</p>
            <p><strong>Licensing and Cost Management:</strong> Analysis and definition of licensing profiles (E3, E5, Business Standard) for cost optimization (OpEx), ensuring each employee had the right tools for their role without budget waste.</p>
            <p><strong>Adoption and Training (Change Management):</strong> Support for the cultural change of users accustomed to the Google interface. Creation of guides and structures that facilitated the adoption of the new Office suite tools, minimizing the impact on daily productivity.</p>
            `
        }
    },

    'seguranca': {
        image: "../static/assets/Restruturacao/seguranca.png",
        video: null,
        animation: null,

        pt: {
            title: "Implementação de Segurança Avançada (EDR CrowdStrike) e Otimização de Infraestrutura",
            subtitle: "Crowdstrike e Otimização de Infraestrutura",
            technologies: "Crowdstrike, Zabbix, PowerShell, Bash",
            year: "2020",
            description: `
                <p><strong>Resumo da Atuação:</strong> Gerenciamento de ponta a ponta (Project Management) da reestruturação da segurança de endpoints e monitoramento da infraestrutura.</p> 
                <p>Liderança de equipe mista (interna e temporária) para elevar a maturidade de cibersegurança e governança de TI em um parque de 330+ ativos (Workstations e Servidores).</p>
                <p><strong>Principais Entregas e Impactos:</strong></p>
                <p><strong>Cybersecurity Hardening com CrowdStrike:</strong> Substituição de antivírus tradicional pela implementação da plataforma CrowdStrike (EDR - Endpoint Detection and Response), elevando a postura de segurança da empresa contra ameaças avançadas e ransomware, cobrindo 100% dos servidores e estações de trabalho.</p>
                <p><strong>Gestão de Equipe e Recursos:</strong> Contratação, onboarding e liderança tática de equipe dedicada, garantindo a entrega do projeto dentro do cronograma (On-Time) e coordenando reportes executivos de progresso para os Stakeholders.</p>
                <p><strong>Saneamento e Compliance:</strong> Realização de varredura completa no ambiente para remoção de softwares não homologados e padronização de hardware legado, garantindo que todas as máquinas estivessem em conformidade com as políticas corporativas antes da blindagem de segurança.</p>
                <p><strong>Observabilidade (Zabbix) e Rede:</strong> Implementação do Zabbix para monitoramento proativo de saúde do ambiente, em paralelo a uma reestruturação física da rede cabeada para suportar melhor distribuição de tráfego.</p>
                <p><strong>Governança de Ativos (ITAM):</strong> Como valor agregado (Value-Add), estruturei o primeiro Controle Unificado de Ativos de TI e Licenciamento (Software Asset Management) da companhia, criando visibilidade total sobre o parque tecnológico e custos associados.</p>
            `
        },
        en: {
            title: "Advanced Security Implementation (EDR CrowdStrike) and Infrastructure Optimization",
            subtitle: "Crowdstrike and Infrastructure Optimization",
            technologies: "Crowdstrike, Zabbix, PowerShell, Bash",
            year: "2020",
            description: `
                <p><strong>Role Summary:</strong> End-to-end management (Project Management) of the endpoint security restructuring and infrastructure monitoring.</p> 
                <p>Leadership of a mixed team (internal and temporary) to raise the cybersecurity maturity and IT governance across a fleet of 330+ assets (Workstations and Servers).</p>
                <p><strong>Key Deliverables and Impacts:</strong></p>
                <p><strong>Cybersecurity Hardening with CrowdStrike:</strong> Replacement of traditional antivirus with the implementation of the CrowdStrike platform (EDR - Endpoint Detection and Response), elevating the company's security posture against advanced threats and ransomware, covering 100% of servers and workstations.</p>
                <p><strong>Team and Resource Management:</strong> Hiring, onboarding, and tactical leadership of a dedicated team, ensuring project delivery on schedule (On-Time) and coordinating executive progress reports for Stakeholders.</p>
                <p><strong>Sanitation and Compliance:</strong> Full environmental scan to remove unapproved software and standardize legacy hardware, ensuring all machines complied with corporate policies before applying the security shield.</p>
                <p><strong>Observability (Zabbix) and Networking:</strong> Implementation of Zabbix for proactive environment health monitoring, alongside a physical restructuring of the wired network to support better traffic distribution.</p>
                <p><strong>Asset Governance (ITAM):</strong> As a Value-Add, I structured the company's first Unified IT Asset and Licensing Control (Software Asset Management), creating total visibility over the technology fleet and associated costs.</p>
            `
        }
    },

    'nohall': {
        image: "../static/assets/NoHall/Nohall.png",
        video: null,
        animation: null,

        pt: {
            title: "Projeto Premiado: Nohall – Connection with Value",
            subtitle: "🏆 Vencedor do FIAP Global Solution 2025 (1º Lugar)",
            technologies: "Figma, Oracle Data Modeler, Canvas",
            year: "Contínuo",
            description: `
                <p>Desenvolvimento de uma solução disruptiva para o setor de RH (HR Tech) visando mitigar o abismo entre o avanço tecnológico exponencial e a estagnação das competências humanas (Soft Skills) na Indústria 5.0.</p> <p>O projeto foi eleito o Melhor Trabalho do Ano, superando expectativas pela complexidade e maturidade da solução desenvolvida em apenas 6 meses de curso.</p>
                <p><strong>O Desafio (Problem Statement):</strong> Identificamos que o mercado de trabalho atual sofre com a desumanização dos processos seletivos e a ineficiência no "Match" entre candidatos e empresas.</p> 
                <p>Estudos indicam que enquanto a tecnologia avança, a falta de padronização na avaliação de habilidades comportamentais gera desigualdade e ineficiência operacional.</p>
                <p><strong>A Solução – Nohall:</strong> Criamos um ecossistema de qualificação mútua que atua em três frentes principais:</p>
                
                <img src="../static/assets/NoHall/Nohall_Arena.png" class="img-float-right" alt="Arena Softskills">
                
                <p><strong>Recrutamento Consciente & "O Não Educativo":</strong> Diferente de plataformas tradicionais, o Nohall bloqueia vagas com requisitos abusivos (ex: exigir sênior para vaga júnior) e fornece feedback automático de desenvolvimento para candidatos rejeitados, combatendo a falta de transparência.</p>
                <p><strong>Arena de Soft Skills (Gamificação & IA):</strong> Projetamos um ambiente imersivo (VR/AR) onde a IA analisa microexpressões, tom de voz e argumentação em cenários simulados (ex: entrevistas, negociações) para validar e treinar soft skills de forma objetiva.</p>
                <p><strong>Portfólio Unificado:</strong> Centralização de códigos (GitHub), currículo e portfólio em um "Perfil Vivo", facilitando a visualização holística do candidato.</p>
                <p><strong>Ferramentas e Tecnologias Aplicadas:</strong></p>
                <p><strong>Design & Prototipagem (Figma):</strong> Criação de interfaces de alta fidelidade, focadas na Jornada do Usuário (UX/UI), desde o Onboarding até os Dashboards de gestão de vagas e a interface imersiva da Arena.</p>
                
                <img src="../static/assets/NoHall/Nohall_BancoDados.png" class="img-float-left" alt="Banco de Dados">
                
                <p><strong>Arquitetura de Dados (Oracle Data Modeler):</strong> Modelagem completa do Banco de Dados (Modelos Lógico e Relacional), estruturando entidades complexas como Usuários, Empresas, Vagas, Skills e as relações de "Match".</p>
                <p><strong>Inteligência Artificial (Gemini):</strong> Utilizada para pesquisa de mercado, estruturação de cenários de teste para a Arena e validação de conceitos da Indústria 5.0.</p>
                <p><strong>Apresentação Visual (Canva):</strong> Desenvolvimento da identidade visual e pitch de venda do produto.</p>
                <p><strong>Principais Aprendizados e Conquistas:</strong></p>
                <p>Ciclo Completo de Desenvolvimento: Experiência prática desde a ideação (Design Thinking) até a arquitetura técnica e prototipagem funcional.</p>
                <p>Trabalho em Equipe: Com muita dedicação e esforços para entregar um MVP complexo dentro de um prazo agressivo (1 semana).</p>
                <p>Reconhecimento Acadêmico: A premiação valida a capacidade de transformar problemas teóricos complexos em soluções práticas, viáveis e tecnicamente bem fundamentadas.</p>
            `
        },
        en: {
            title: "Award-winning Project: Nohall – Connection with Value",
            subtitle: "🏆 Winner of FIAP Global Solution 2025 (1st Place)",
            technologies: "Figma, Oracle Data Modeler, Canvas",
            year: "Continuous",
            description: `
                <p>Development of a disruptive solution for the HR sector (HR Tech) aimed at bridging the gap between exponential technological advancement and the stagnation of human competencies (Soft Skills) in Industry 5.0.</p> <p>The project was voted Best Work of the Year, exceeding expectations due to the complexity and maturity of the solution developed in just 6 months of the course.</p>
                <p><strong>The Challenge (Problem Statement):</strong> We identified that the current job market suffers from the dehumanization of selection processes and inefficiency in the "Match" between candidates and companies.</p> 
                <p>Studies indicate that while technology advances, the lack of standardization in behavioral skills assessment generates inequality and operational inefficiency.</p>
                <p><strong>The Solution – Nohall:</strong> We created a mutual qualification ecosystem acting on three main fronts:</p>
                
                <img src="../static/assets/NoHall/Nohall_Arena.png" class="img-float-right" alt="Softskills Arena">
                
                <p><strong>Conscious Recruiting & "The Educational No":</strong> Unlike traditional platforms, Nohall blocks jobs with abusive requirements (e.g., demanding senior skills for a junior role) and provides automatic development feedback for rejected candidates, combating the lack of transparency.</p>
                <p><strong>Soft Skills Arena (Gamification & AI):</strong> We designed an immersive environment (VR/AR) where AI analyzes micro-expressions, tone of voice, and argumentation in simulated scenarios (e.g., interviews, negotiations) to objectively validate and train soft skills.</p>
                <p><strong>Unified Portfolio:</strong> Centralization of codes (GitHub), resume, and portfolio in a "Living Profile", facilitating holistic candidate visualization.</p>
                <p><strong>Applied Tools and Technologies:</strong></p>
                <p><strong>Design & Prototyping (Figma):</strong> Creation of high-fidelity interfaces, focused on the User Journey (UX/UI), from Onboarding to job management Dashboards and the Arena's immersive interface.</p>
                
                <img src="../static/assets/NoHall/Nohall_BancoDados.png" class="img-float-left" alt="Database">
                
                <p><strong>Data Architecture (Oracle Data Modeler):</strong> Complete Database modeling (Logical and Relational Models), structuring complex entities such as Users, Companies, Jobs, Skills, and "Match" relations.</p>
                <p><strong>Artificial Intelligence (Gemini):</strong> Used for market research, structuring test scenarios for the Arena, and validating Industry 5.0 concepts.</p>
                <p><strong>Visual Presentation (Canva):</strong> Development of the product's visual identity and sales pitch.</p>
                <p><strong>Key Learnings and Achievements:</strong></p>
                <p>Complete Development Cycle: Practical experience from ideation (Design Thinking) to technical architecture and functional prototyping.</p>
                <p>Teamwork: With much dedication and effort to deliver a complex MVP within an aggressive timeframe (1 week).</p>
                <p>Academic Recognition: The award validates the ability to transform complex theoretical problems into practical, viable, and technically well-founded solutions.</p>
            `
        }
    },

    'portfolio': {
        image: "../static/assets/The_Bridge/The_Bridge_Portfolio.png", // Sugestão: Tire um print bonito da página principal e salve com esse nome!
        video: null,
        animation: null,

        pt: {
            title: "The Bridge: Portfólio Interativo & Experiência Digital",
            subtitle: "Desenvolvimento Front-end Avançado & UX/UI",
            technologies: "HTML5, CSS3 (Glassmorphism), Vanilla JS, Glide.js, Prompt Engineering",
            year: "2026",
            description: `
                <p><strong>Resumo da Atuação:</strong> Idealização, design e desenvolvimento de um portfólio interativo (The Bridge) para unificar 18 anos de experiência em infraestrutura com as minhas novas habilidades em desenvolvimento Full Stack. O projeto foi construído do zero, focando em performance e em uma experiência de usuário (UX) imersiva.</p>
                <p><strong>Principais Entregas e Impactos:</strong></p>
                <p><strong>Engenharia de Prompt e Pair Programming com IA:</strong> Utilização avançada de Inteligência Artificial como co-piloto de desenvolvimento, iterando códigos complexos, refatorando lógicas de JavaScript e garantindo as melhores práticas de Clean Code.</p>
                <p><strong>Design Imersivo (Glassmorphism & Terminal):</strong> Criação de uma interface moderna mesclando o conceito visual de "Glassmorphism" com a estética de terminal, prestando uma homenagem ao meu sólido background em infraestrutura e Linux.</p>
                <p><strong>Internacionalização (i18n) Dinâmica:</strong> Implementação de um motor de tradução nativo em Vanilla JavaScript, permitindo a troca instantânea entre Português e Inglês sem recarregar a página, retendo a preferência do usuário via LocalStorage.</p>
                <p><strong>Componentes Interativos & Responsividade:</strong> Desenvolvimento de Flashcards 3D, integração avançada do Glide.js com efeito "Center Mode" e responsividade fluida (Mobile-First adaptado), garantindo usabilidade impecável em qualquer dispositivo.</p>
                <p><strong>Easter Eggs e Microinterações:</strong> Programação de um terminal secreto interativo e do efeito "Matrix" oculto, demonstrando domínio em manipulação do DOM e Canvas API, além de criar uma experiência lúdica e engajadora para os recrutadores.</p>
            `
        },
        en: {
            title: "The Bridge: Interactive Portfolio & Digital Experience",
            subtitle: "Advanced Front-end Development & UX/UI",
            technologies: "HTML5, CSS3 (Glassmorphism), Vanilla JS, Glide.js, Prompt Engineering",
            year: "2026",
            description: `
                <p><strong>Role Summary:</strong> Ideation, design, and development of an interactive portfolio (The Bridge) to unify 18 years of infrastructure experience with my new Full Stack development skills. The project was built from scratch, focusing on performance and an immersive user experience (UX).</p>
                <p><strong>Key Deliverables and Impacts:</strong></p>
                <p><strong>Prompt Engineering and AI Pair Programming:</strong> Advanced use of Artificial Intelligence as a development co-pilot, iterating complex code, refactoring JavaScript logic, and ensuring Clean Code best practices.</p>
                <p><strong>Immersive Design (Glassmorphism & Terminal):</strong> Creation of a modern interface blending the visual concept of "Glassmorphism" with a terminal aesthetic, paying homage to my solid background in infrastructure and Linux.</p>
                <p><strong>Dynamic Internationalization (i18n):</strong> Implementation of a native translation engine in Vanilla JavaScript, allowing instant switching between Portuguese and English without reloading the page, retaining user preference via LocalStorage.</p>
                <p><strong>Interactive Components & Responsiveness:</strong> Development of 3D Flashcards, advanced integration of Glide.js with a "Center Mode" effect, and fluid responsiveness, ensuring flawless usability on any device.</p>
                <p><strong>Easter Eggs and Micro-interactions:</strong> Programming of a secret interactive terminal and a hidden "Matrix" effect, demonstrating mastery of DOM manipulation and the Canvas API, while creating a playful and engaging experience for recruiters.</p>
            `
        }
    },

    'careplus': {
        image: "../static/assets/CarPlusFamily/CarPlusFamily Homepage.png",
        video: null,
        animation: null,

        pt: {
            title: "Care Plus Family – Ecossistema de Saúde Gamificada & Engajamento Familiar",
            subtitle: "🏥 Desafio Corporativo & Acadêmico FIAP + Care Plus",
            technologies: "HTML5, CSS3, JavaScript (ES6 Modules), Bootstrap 5, WhatsApp API, Oracle SQL / MER, UX/UI Design",
            year: "2026",
            description: `
                <p><strong>Resumo da Atuação:</strong> Desenvolvimento de uma solução inovadora para o ecossistema da <strong>Care Plus</strong> (operadora de saúde corporativa premium), idealizada durante o Challenge universitário na FIAP. O projeto foca em transformar a relação das famílias com a medicina preventiva, combatendo a abstenção de consultas e incentivando hábitos saudáveis contínuos por meio de tecnologia e gamificação.</p>
                
                <p><strong>O Desafio (Problem Statement):</strong> O setor de saúde suplementar enfrenta custos crescentes e desperdício operacional provocados por dois fatores centrais: a cultura reativa da população (buscar o médico apenas na doença) e as altas taxas de <em>No-Show</em> (pacientes que agendam consultas e exames, mas não comparecem, gerando ociosidade na rede credenciada).</p>

                <img src="../static/assets/CarPlusFamily/CarPlusFamily Engajamento familiar combate NOSHOW.png" class="img-float-right" alt="Engajamento Familiar e Combate ao No-Show">

                <p><strong>Engajamento Familiar & Combate ao No-Show:</strong> Estruturamos um mecanismo integrado de confirmações ativas e incentivo mútuo entre os membros da família. Ao conectar dependentes e titulares na mesma plataforma, o sistema cria um ciclo de cuidado compartilhado, com lembretes inteligentes e recompensas que reduzem diretamente a abstenção nas consultas agendadas.</p>

                <img src="../static/assets/CarPlusFamily/CarPlusFamily Gamificação.png" class="img-float-left" alt="Game Plus - Gamificação em Saúde">

                <p><strong>Game Plus + (A Saúde Gamificada):</strong> Projetamos um módulo interativo onde manter a saúde em dia gera benefícios tangíveis. O cumprimento de metas preventivas (como check-ups periódicos, vacinação, hidratação e atividades físicas) gera pontos no ecossistema familiar. Esses pontos podem ser convertidos em vantagens exclusivas na rede de parceiros Care Plus.</p>

                <img src="../static/assets/CarPlusFamily/CarPlusFamily Avatar.png" class="img-float-right" alt="Personalização de Avatares">

                <p><strong>Personalização de Avatares & Psicologia Comportamental:</strong> Para aproximar o público jovem e tornar a jornada engajadora, criamos uma interface lúdica com avatares customizáveis. Cada membro da família desbloqueia novos itens e personalizações conforme mantém sua constância nos cuidados de saúde, aplicando princípios modernos de <em>Behavioral Design</em>.</p>

                <img src="../static/assets/CarPlusFamily/CarPlusFamily Agendamentos.png" class="img-float-left" alt="Agendamento Inteligente">

                <p><strong>Jornada de Agendamento Fluida & Telemedicina:</strong> Otimização da experiência do usuário (UX) no fluxo de busca e agendamento de consultas médicas e odontológicas. O módulo centraliza a agenda de toda a família, oferecendo acesso rápido à Telemedicina 24 horas e localização inteligente de prestadores credenciados.</p>

                <img src="../static/assets/CarPlusFamily/CarPlusFamily Integração com whatsapp por API.png" class="img-float-right" alt="Integração WhatsApp API">

                <p><strong>Automação Conversacional & WhatsApp Business API:</strong> Integração estratégica com a API do WhatsApp para notificações em tempo real. O paciente recebe lembretes automatizados com confirmação/cancelamento em 1 clique, orientações pré-exame e integração com assistentes virtuais de voz, garantindo acessibilidade e conveniência no canal mais utilizado do Brasil.</p>

                <div class="clear" style="margin-bottom: 15px;"></div>

                <img src="../static/assets/CarPlusFamily/CarPlusFamily Modelagem de  dados MER.png" class="img-float-left" alt="Modelagem de Dados MER">

                <p><strong>Arquitetura e Modelagem de Dados Relacional (MER):</strong> Desenvolvimento da modelagem conceitual e lógica do banco de dados (MER/DER) utilizando Oracle Data Modeler. A estrutura foi projetada para suportar alta cardinalidade, relacionando titulares, dependentes, histórico clínico, transações de pontos da gamificação e logs de notificações.</p>

                <div class="clear" style="margin-bottom: 15px;"></div>

                <p><strong>Entregas e Competências Desenvolvidas:</strong></p>
                <p>• <strong>Visão de Produto & Negócio:</strong> Aplicação prática de tecnologia para endereçar dores reais de uma grande operadora de saúde (redução de custos com sinistralidade e No-Show).</p>
                <p>• <strong>Arquitetura Front-end Modular:</strong> Código estruturado em JavaScript moderno (ES6 Modules), interface responsiva com Bootstrap 5 e componentização limpa.</p>
                <p>• <strong>Engenharia de Dados:</strong> Modelagem relacional robusta e normalizada, garantindo integridade e consistência dos dados familiares e clínicos.</p>
            `
        },
        en: {
            title: "Care Plus Family – Gamified Health Ecosystem & Family Engagement",
            subtitle: "🏥 FIAP + Care Plus Corporate & Academic Challenge",
            technologies: "HTML5, CSS3, JavaScript (ES6 Modules), Bootstrap 5, WhatsApp API, Oracle SQL / ERD, UX/UI Design",
            year: "2025",
            description: `
                <p><strong>Role Summary:</strong> Engineering an innovative digital solution for the <strong>Care Plus</strong> ecosystem (a leading premium corporate healthcare provider in Brazil), conceived during the FIAP academic challenge. The project aims to reshape how families engage with preventive medicine, drastically mitigating appointment no-shows and encouraging persistent healthy habits through technology and gamification.</p>
                
                <p><strong>The Challenge (Problem Statement):</strong> The private healthcare industry faces escalating costs and substantial operational waste driven by two core factors: a reactive care culture (seeking healthcare only when illness strikes) and high <em>No-Show</em> rates (patients booking appointments and diagnostic exams but failing to attend, resulting in idle clinical capacity).</p>

                <img src="../static/assets/CarPlusFamily/CarPlusFamily Engajamento familiar combate NOSHOW.png" class="img-float-right" alt="Family Engagement and No-Show Prevention">

                <p><strong>Family Engagement & No-Show Prevention:</strong> We built an integrated mechanism combining active confirmations and mutual family incentives. By connecting planholders and dependents on a unified platform, the system establishes a shared cycle of care, delivering intelligent reminders and rewards that directly drive down absenteeism in scheduled appointments.</p>

                <img src="../static/assets/CarPlusFamily/CarPlusFamily Gamificação.png" class="img-float-left" alt="Game Plus - Gamified Health">

                <p><strong>Game Plus + (Gamified Healthcare):</strong> We designed an interactive module where staying healthy yields tangible rewards. Completing preventive milestones (such as routine check-ups, vaccinations, hydration goals, and physical activity) awards points within the family ecosystem. These points can be redeemed for exclusive benefits across Care Plus partner networks.</p>

                <img src="../static/assets/CarPlusFamily/CarPlusFamily Avatar.png" class="img-float-right" alt="Avatar Customization">

                <p><strong>Avatar Customization & Behavioral Psychology:</strong> To appeal to younger audiences and ensure high user retention, we crafted a playful interface featuring customizable avatars. Each family member unlocks new accessories and customization tiers as they sustain consistent health habits, applying modern <em>Behavioral Design</em> principles.</p>

                <img src="../static/assets/CarPlusFamily/CarPlusFamily Agendamentos.png" class="img-float-left" alt="Smart Scheduling">

                <p><strong>Frictionless Scheduling Journey & Telemedicine:</strong> Optimized user experience (UX) across the discovery and scheduling flows for medical and dental consultations. The platform consolidates the entire family's calendar, delivering 1-click access to 24/7 Telemedicine and smart geolocated search for accredited providers.</p>

                <img src="../static/assets/CarPlusFamily/CarPlusFamily Integração com whatsapp por API.png" class="img-float-right" alt="WhatsApp Business API Integration">

                <p><strong>Conversational Automation & WhatsApp Business API:</strong> Strategic integration with the WhatsApp API for real-time engagement. Patients receive automated alerts with 1-tap confirmation/rescheduling, pre-exam guidelines, and voice assistant connectivity, ensuring seamless convenience on the country's most ubiquitous messaging channel.</p>

                <div class="clear" style="margin-bottom: 15px;"></div>

                <img src="../static/assets/CarPlusFamily/CarPlusFamily Modelagem de  dados MER.png" class="img-float-left" alt="Data Architecture and ERD">

                <p><strong>Relational Data Architecture & ERD Modeling:</strong> Designed the conceptual and logical database architecture (ERD/DER) using Oracle Data Modeler. The data structure was built to handle high cardinality, efficiently relating primary holders, dependents, clinical records, gamification reward ledgers, and notification logs.</p>

                <div class="clear" style="margin-bottom: 15px;"></div>

                <p><strong>Key Deliverables & Core Competencies:</strong></p>
                <p>• <strong>Product & Business Acumen:</strong> Practical application of technology addressing critical pain points for an enterprise healthcare provider (reducing claims loss ratios and no-show overhead).</p>
                <p>• <strong>Modular Front-end Architecture:</strong> Codebase structured with modern JavaScript (ES6 Modules), responsive layout powered by Bootstrap 5, and clean UI componentization.</p>
                <p>• <strong>Data Engineering:</strong> Robust, normalized relational modeling guaranteeing data integrity and consistency across family profiles and clinical interactions.</p>
            `
        }
    },

    'elo': {
        image: "../static/assets/ELO_ESG/HomePage.png",
        video: null,
        animation: null,

        pt: {
            title: "ELO — Aplicativo Mobile Nativo de Educação Financeira & Sustentabilidade ESG",
            subtitle: "🌿 Kotlin 2.0 • Jetpack Compose • Google Gemini AI • Room SQLite • Firebase Auth",
            technologies: "Android Nativo (Kotlin 2.0), Jetpack Compose (M3), Google Gemini LLM, Firebase Auth, Room / SQLite, Dagger Hilt 2.51, Retrofit 2, Coroutines, CI/CD GitHub Actions",
            year: "2026",
            description: `
                <p><strong>Resumo da Atuação:</strong> Concepção e desenvolvimento de um aplicativo mobile nativo construído com o que há de mais moderno no ecossistema Android (Kotlin 2.0 e Jetpack Compose). O <strong>ELO</strong> une inteligência artificial generativa à teoria dos três pilares <strong>ESG (Environmental, Social and Governance)</strong>, democratizando a educação financeira familiar e a consciência socioambiental.</p>
                
                <p><strong>Autenticação Segura na Nuvem (Firebase Auth):</strong> O onboarding e controle de acesso foram arquitetados utilizando o <strong>Firebase Authentication Android SDK</strong>, integrando validação reativa de força de senha em tempo real, proteção de dados e perfis criptografados na nuvem.</p>

                <img src="../static/assets/ELO_ESG/Dashboard.png" class="img-float-right" alt="Dashboard Financeiro ELO">

                <p><strong>Dashboard & Gestão Orçamentária em Tempo Real:</strong> Uma interface reativa construída com <em>Jetpack Compose Material 3</em> e arquitetura <strong>MVVM + Clean Architecture</strong>. Permite visualização imediata do saldo mensal, gráfico dinâmico de despesas vs receitas, busca de transações e acesso ao assistente de IA através de Floating Action Button (FAB).</p>

                <img src="../static/assets/ELO_ESG/Lançamentos.png" class="img-float-left" alt="Registro com Inteligência Artificial Gemini">

                <p><strong>Registro com IA Generativa (Google Gemini LLM):</strong> Implementação de processamento de linguagem natural (NLP) consumindo a API do <strong>Google Gemini</strong> (modelo <em>gemini-flash-lite</em>). O usuário registra transações de forma conversacional (ex: <em>"Gastei 35 reais no almoço hoje"</em>), e a IA extrai automaticamente valor, tipo de despesa, categoria e data com alta precisão.</p>

                <img src="../static/assets/ELO_ESG/Educação Financeira.png" class="img-float-right" alt="Educação Financeira e Flashcards">

                <p><strong>Educação Financeira Imersiva:</strong> Trilha pedagógica dividida em 5 módulos com microaulas interativas sobre juros, reserva de emergência e orçamento familiar. Inclui sistema de <strong>Flashcards 3D interativos</strong> com virada de card e <strong>Quizzes pontuados</strong> com feedback instantâneo de retenção.</p>

                <img src="../static/assets/ELO_ESG/Finanças.png" class="img-float-left" alt="Metas e Limites Orçamentários">

                <p><strong>Metas, Tetos Orçamentários e Score de Saúde:</strong> Visualização analítica dos gastos com gráficos de distribuição por categorias, histórico de evolução financeira semestral, alertas de limite de gastos por categoria e algoritmo proprietário para cálculo do <em>Score de Saúde Financeira</em>.</p>

                <img src="../static/assets/ELO_ESG/Conquistas.png" class="img-float-right" alt="Gamificação e Conquistas">

                <p><strong>Gamificação e Psicologia de Engajamento:</strong> Sistema motivacional com níveis progressivos de evolução financeira (ex: <em>"Guardião Financeiro"</em>), acúmulo de pontos de experiência (XP) e medalhas exclusivas desbloqueadas conforme o cumprimento de metas de economia e aprendizado.</p>

                <img src="../static/assets/ELO_ESG/Economize.png" class="img-float-left" alt="Pilar Ambiental ESG">

                <p><strong>Pilar Ambiental (E - Environmental) & Green IT:</strong> Guias práticos expansíveis para redução de consumo de água e energia elétrica nas residências. Incorpora princípios inovadores de <strong>Green IT</strong>, orientando sobre uso consciente de inteligência artificial e otimização de processamento para economia energética em Data Centers.</p>

                <img src="../static/assets/ELO_ESG/Social.png" class="img-float-right" alt="Pilar Social e Localizador CRAS">

                <p><strong>Pilar Social (S - Social) & Integração ViaCEP:</strong> Hub de assistência com orientações sobre programas sociais (Bolsa Família, BPC, Tarifa Social) e ferramenta de <strong>Localização Inteligente de postos CRAS</strong> via consulta de CEP consumindo a API pública do <em>ViaCEP</em> com tratamento assíncrono via Retrofit.</p>

                <div class="clear" style="margin-bottom: 15px;"></div>

                <img src="../static/assets/ELO_ESG/SQLite Banco de dados..png" class="img-float-left" alt="Persistência Local Room e SQLite">

                <p><strong>Persistência Local Offline-First (Room / SQLite):</strong> Arquitetura de dados local utilizando <strong>Room Database (SQLite)</strong> com DAOs otimizados (<em>TransacaoDao</em>, <em>OrcamentoDao</em>) e suporte a <em>Migrations</em> estruturadas. Garantia de operação 100% fluida mesmo sem conectividade, validada em tempo de execução através do <em>Database Inspector</em> no Android Studio.</p>

                <div class="clear" style="margin-bottom: 15px;"></div>

                <p><strong>Excelência de Engenharia, Qualidade e DevOps:</strong></p>
                <p>• <strong>Injeção de Dependências:</strong> <strong>Dagger Hilt 2.51</strong> desacoplando ViewModels, Repositories e Serviços de Rede com ciclo de vida unificado.</p>
                <p>• <strong>Assincronismo Reativo:</strong> Kotlin Coroutines e StateFlow para fluxos de dados unidirecionais seguros contra vazamento de memória.</p>
                <p>• <strong>Testes Automatizados:</strong> Testes unitários com <strong>MockK / JUnit 4</strong> para lógica de negócio e testes instrumentados de banco de dados com Room In-Memory.</p>
                <p>• <strong>CI/CD & Otimização:</strong> Pipeline automatizada no <strong>GitHub Actions</strong> para build e testes, com minificação avançada via <strong>R8/ProGuard</strong> gerando um APK ultra-leve de apenas ~7.9 MB.</p>
                <p>• <strong>Repositório no GitHub:</strong> <a href="https://github.com/zambonib/ELO_ESG" target="_blank" style="color: #39ff14; text-decoration: underline; font-weight: 600;">github.com/zambonib/ELO_ESG</a></p>
            `
        },
        en: {
            title: "ELO — Native ESG Mobile App for Financial Education & Sustainability",
            subtitle: "🌿 Kotlin 2.0 • Jetpack Compose • Google Gemini AI • Room SQLite • Firebase Auth",
            technologies: "Native Android (Kotlin 2.0), Jetpack Compose (M3), Google Gemini LLM, Firebase Auth, Room / SQLite, Dagger Hilt 2.51, Retrofit 2, Coroutines, GitHub Actions CI/CD",
            year: "2026",
            description: `
                <p><strong>Role Summary:</strong> Design and development of a native mobile application built on the modern Android ecosystem (Kotlin 2.0 and Jetpack Compose). <strong>ELO</strong> merges generative artificial intelligence with the three pillars of <strong>ESG (Environmental, Social, and Governance)</strong>, democratizing family financial education and socio-environmental awareness.</p>
                
                <p><strong>Secure Cloud Authentication (Firebase Auth):</strong> Onboarding and user identity are architected using the <strong>Firebase Authentication Android SDK</strong>, delivering real-time password strength validation, secure data access, and cloud-encrypted profiles.</p>

                <img src="../static/assets/ELO_ESG/Dashboard.png" class="img-float-right" alt="ELO Financial Dashboard">

                <p><strong>Real-time Financial Dashboard:</strong> A reactive interface built with <em>Jetpack Compose Material 3</em> following <strong>MVVM + Clean Architecture</strong> principles. Delivers instant visibility into monthly balances, dynamic income vs. expenses tracking, transaction lookup, and AI quick-access via Floating Action Button (FAB).</p>

                <img src="../static/assets/ELO_ESG/Lançamentos.png" class="img-float-left" alt="Gemini Generative AI Logging">

                <p><strong>Generative AI Transaction Logging (Google Gemini LLM):</strong> Natural language parsing (NLP) powered by the <strong>Google Gemini API</strong> (<em>gemini-flash-lite</em>). Users log transactions conversationally (e.g., <em>"I spent 35 dollars on lunch today"</em>), and the LLM accurately extracts amounts, expense types, categories, and timestamps in real time.</p>

                <img src="../static/assets/ELO_ESG/Educação Financeira.png" class="img-float-right" alt="Financial Literacy & Flashcards">

                <p><strong>Immersive Financial Literacy:</strong> A structured 5-module curriculum with micro-lessons on compound interest, emergency reserves, and budgeting. Features <strong>interactive 3D Flashcards</strong> and <strong>scored quizzes</strong> with instant retention feedback.</p>

                <img src="../static/assets/ELO_ESG/Finanças.png" class="img-float-left" alt="Budget Limits & Health Score">

                <p><strong>Budget Ceilings & Financial Health Score:</strong> Category breakdown charts, 6-month financial evolution metrics, proactive spending limit alerts, and a proprietary algorithm calculating a composite <em>Financial Health Score</em>.</p>

                <img src="../static/assets/ELO_ESG/Conquistas.png" class="img-float-right" alt="Gamification & Achievements">

                <p><strong>Gamification & Retention:</strong> Tiered progression system (e.g., <em>"Financial Guardian"</em>), XP accumulation bars, and unlockable achievement badges rewarding savings milestones and curriculum completion.</p>

                <img src="../static/assets/ELO_ESG/Economize.png" class="img-float-left" alt="Environmental Pillar ESG">

                <p><strong>Environmental Pillar (E) & Green IT:</strong> Actionable expandable guides for water and electricity reduction. Integrates cutting-edge <strong>Green IT</strong> practices, coaching users on efficient AI prompting and compute conservation to lower cloud data center carbon footprints.</p>

                <img src="../static/assets/ELO_ESG/Social.png" class="img-float-right" alt="Social Pillar & CRAS Locator">

                <p><strong>Social Pillar (S) & ViaCEP Integration:</strong> Social assistance hub providing eligibility criteria for public benefits, paired with a <strong>Smart Social Services (CRAS) Locator</strong> querying postal codes via the <em>ViaCEP API</em> through asynchronous Retrofit calls.</p>

                <div class="clear" style="margin-bottom: 15px;"></div>

                <img src="../static/assets/ELO_ESG/SQLite Banco de dados..png" class="img-float-left" alt="Room SQLite Local Persistence">

                <p><strong>Offline-First Local Persistence (Room / SQLite):</strong> Robust local persistence layer utilizing <strong>Room Database (SQLite)</strong> with optimized DAOs (<em>TransacaoDao</em>, <em>OrcamentoDao</em>) and schema migrations. Ensures full offline functionality, inspected live via Android Studio's <em>Database Inspector</em>.</p>

                <div class="clear" style="margin-bottom: 15px;"></div>

                <p><strong>Engineering Quality, Architecture & DevOps:</strong></p>
                <p>• <strong>Dependency Injection:</strong> <strong>Dagger Hilt 2.51</strong> decoupling ViewModels, Repositories, and Network Services with unified lifecycle scoping.</p>
                <p>• <strong>Reactive Concurrency:</strong> Kotlin Coroutines and StateFlow enabling memory-safe unidirectional data flow (UDF).</p>
                <p>• <strong>Automated Testing:</strong> Unit testing with <strong>MockK / JUnit 4</strong> for business logic and Room In-Memory instrumented database tests.</p>
                <p>• <strong>CI/CD & Production Hardening:</strong> Automated <strong>GitHub Actions</strong> pipeline running builds and test suites on every push/PR, paired with <strong>R8/ProGuard</strong> minification yielding an ultra-optimized ~7.9 MB APK.</p>
                <p>• <strong>GitHub Repository:</strong> <a href="https://github.com/zambonib/ELO_ESG" target="_blank" style="color: #39ff14; text-decoration: underline; font-weight: 600;">github.com/zambonib/ELO_ESG</a></p>
            `
        }
    },

    'cinevoto': {
        image: "../static/assets/CineVoto/HomePage.png",
        video: null,
        animation: null,

        pt: {
            title: "CineVoto 2.0 – Sistema de Votação em Tempo Real",
            subtitle: "Web Application • Full Stack & Cloud Real-Time",
            technologies: "Java 21, JavaScript (ES6+ Modules), Firebase Auth, Cloud Firestore, HTML5, CSS3",
            year: "2026",
            description: `
                <p><strong>Resumo do Projeto:</strong> O <strong>CineVoto 2.0</strong> é uma aplicação web moderna de alta performance projetada para resolver de forma democrática e em tempo real a escolha de filmes em sessões de cinema com amigos ou família. Na versão 2.0, o projeto passou por uma evolução arquitetural completa: superou a persistência local em arquivos de texto para integrar a infraestrutura em nuvem do <strong>Google Firebase</strong> (Authentication e Cloud Firestore) aliada a um servidor backend ultraleve em <strong>Java 21 puro</strong>.</p>

                <p><strong>Principais Funcionalidades & Arquitetura Técnica:</strong></p>

                <img src="../static/assets/CineVoto/Login.png" class="img-float-right" alt="Tela de Autenticação com Google Sign-In">

                <p><strong>Autenticação Federada com Google (Firebase Auth):</strong> Login seguro em um único clique utilizando a conta Google. Cada participante é imediatamente identificado com seu nome oficial, e-mail e avatar fotográfico, garantindo rastreabilidade e integridade para cada voto emitido na sessão.</p>

                <img src="../static/assets/CineVoto/HomePage.png" class="img-float-left" alt="Painel Inicial e Criação de Salas">

                <p><strong>Gestão Dinâmica de Salas & Papéis (Admin vs Votantes):</strong> O sistema implementa separação clara de responsabilidades. O <strong>Criador da Sala (Admin)</strong> gera um código de acesso exclusivo de 6 caracteres, cadastra e gerencia o catálogo de filmes da rodada. Os <strong>Participantes</strong> acessam instantaneamente via link direto (<code>?sala=CODIGO</code>) ou inserção manual do código.</p>

                <img src="../static/assets/CineVoto/TelaAdministradorSala.png" class="img-float-right" alt="Painel do Administrador da Sala com Apuração ao Vivo">

                <p><strong>Painel do Administrador & Apuração ao Vivo:</strong> O painel administrativo exibe em tempo real o status de cada votante conectado (com avatares visuais), contagem de votos auditável e controle total de encerramento da rodada com declaração automática do filme vencedor.</p>

                <img src="../static/assets/CineVoto/TelaVotacao.png" class="img-float-left" alt="Interface de Votação Interativa">

                <p><strong>Interface de Votação Interativa & Responsiva:</strong> Interface cinematográfica inspirada em salas de cinema (Dark Cinema com acentos neon), permitindo que os votantes escolham seus títulos favoritos com feedback tátil e visual instantâneo em qualquer dispositivo móvel ou desktop.</p>

                <img src="../static/assets/CineVoto/ConvidadoVotando.png" class="img-float-right" alt="Experiência do Convidado em Tempo Real">

                <p><strong>Sincronização em Tempo Real (Cloud Firestore):</strong> Utilizando ouvintes reativos de snapshots (<code>onSnapshot</code>), todos os votos, entradas de participantes e atualizações de catálogo refletem instantaneamente na tela de todos os envolvidos sem necessidade de recarregar a página (F5) ou de técnicas dispendiosas de polling.</p>

                <div class="clear" style="margin-bottom: 15px;"></div>

                <img src="../static/assets/CineVoto/Banco de dados Firestore.png" class="img-float-left" alt="Console do Banco de Dados Cloud Firestore">

                <p><strong>Persistência NoSQL & Histórico Permanente:</strong> Modelagem de dados distribuída no <strong>Cloud Firestore</strong>. Os filmes vencedores são consolidados permanentemente no perfil individual do usuário (<code>usuarios/{uid}.filmesAssistidos</code>), preservando o histórico pessoal de sessões passadas mesmo após o encerramento da sala.</p>

                <div class="clear" style="margin-bottom: 15px;"></div>

                <p><strong>Engenharia de Software, Backend Java & Segurança:</strong></p>
                <p>• <strong>Backend Ultraleve em Java 21:</strong> Servidor HTTP de alta velocidade implementado com as APIs nativas do JDK (<code>com.sun.net.httpserver</code>). Inicialização praticamente instantânea, zero dependências externas pesadas (sem frameworks volumosos) e baixíssimo consumo de memória.</p>
                <p>• <strong>Bloqueio Inteligente de Duplicatas:</strong> Algoritmo de normalização insensível a maiúsculas, minúsculas, espaços e acentuação gráfica (ex: <em>"A Origem"</em>, <em>"a origem"</em> e <em>"À Origem"</em> são unificados), impedindo cadastros repetidos e títulos já assistidos em sessões anteriores.</p>
                <p>• <strong>Regras de Segurança & Isolamento de Credenciais:</strong> Políticas de segurança declarativas no Firestore (<code>firestore.rules</code>) assegurando que apenas usuários autenticados gravem dados, com chaves de API isoladas do versionamento através de boas práticas com <code>.gitignore</code> e template <code>firebase-config.example.js</code>.</p>
                <p>• <strong>Repositório no GitHub:</strong> <a href="https://github.com/zambonib/cinevoto" target="_blank" style="color: #39ff14; text-decoration: underline; font-weight: 600;">github.com/zambonib/cinevoto</a></p>
            `
        },
        en: {
            title: "CineVoto 2.0 – Real-Time Voting System",
            subtitle: "Web Application • Full Stack & Cloud Real-Time",
            technologies: "Java 21, JavaScript (ES6+ Modules), Firebase Auth, Cloud Firestore, HTML5, CSS3",
            year: "2026",
            description: `
                <p><strong>Project Overview:</strong> <strong>CineVoto 2.0</strong> is a high-performance, modern web application engineered to democratically streamline movie selection for group and family movie nights in real time. In version 2.0, the system underwent a major architectural overhaul: replacing local text-file persistence with the cloud infrastructure of <strong>Google Firebase</strong> (Authentication and Cloud Firestore), coupled with an ultra-lightweight native <strong>Java 21</strong> backend server.</p>

                <p><strong>Core Features & Technical Architecture:</strong></p>

                <img src="../static/assets/CineVoto/Login.png" class="img-float-right" alt="Google Sign-In Authentication Screen">

                <p><strong>Federated Authentication with Google (Firebase Auth):</strong> Secure one-click login powered by Google Identity. Each voter is instantly authenticated with their verified display name, email, and photo avatar, guaranteeing accountability and vote integrity across the session.</p>

                <img src="../static/assets/CineVoto/HomePage.png" class="img-float-left" alt="Home Dashboard and Room Creation">

                <p><strong>Dynamic Rooms & Role Segregation (Admin vs Voters):</strong> Strict separation of responsibilities. The <strong>Room Creator (Admin)</strong> provisions a 6-character access room code and manages the round movie catalog. <strong>Voters</strong> join instantaneously through direct shared links (<code>?sala=CODE</code>) or manual code entry.</p>

                <img src="../static/assets/CineVoto/TelaAdministradorSala.png" class="img-float-right" alt="Admin Control Center with Live Tallying">

                <p><strong>Admin Control Center & Live Tallying:</strong> The administration dashboard monitors connected voters in real time (displaying visual avatars), delivers an auditable live vote count, and manages round termination with automatic winning title declaration.</p>

                <img src="../static/assets/CineVoto/TelaVotacao.png" class="img-float-left" alt="Interactive Voting Interface">

                <p><strong>Interactive & Responsive Voting UI:</strong> Dark Cinema aesthetic with vibrant neon highlights, providing intuitive voting gestures with immediate visual feedback across mobile and desktop environments.</p>

                <img src="../static/assets/CineVoto/ConvidadoVotando.png" class="img-float-right" alt="Real-Time Guest Experience">

                <p><strong>Real-Time Synchronization (Cloud Firestore):</strong> Utilizing reactive <code>onSnapshot</code> listeners, vote submissions, participant joins, and catalog changes propagate instantly across all active screens with zero page reloads or polling overhead.</p>

                <div class="clear" style="margin-bottom: 15px;"></div>

                <img src="../static/assets/CineVoto/Banco de dados Firestore.png" class="img-float-left" alt="Cloud Firestore NoSQL Database Console">

                <p><strong>NoSQL Cloud Persistence & Permanent History:</strong> Distributed data modeling in <strong>Cloud Firestore</strong>. Winning movies are permanently appended to the user profile (<code>usuarios/{uid}.filmesAssistidos</code>), preserving individual movie night histories across session resets.</p>

                <div class="clear" style="margin-bottom: 15px;"></div>

                <p><strong>Software Engineering, Java Backend & Security:</strong></p>
                <p>• <strong>Ultra-Lightweight Java 21 Backend:</strong> High-throughput HTTP server leveraging standard JDK networking APIs (<code>com.sun.net.httpserver</code>). Sub-second boot times, zero heavy external frameworks, and minimal RAM footprint.</p>
                <p>• <strong>Intelligent Duplicate Prevention:</strong> Case-insensitive, diacritic-insensitive normalization algorithm (e.g., <em>"A Origem"</em>, <em>"a origem"</em>, and <em>"À Origem"</em> resolve identically), preventing duplicate movie entries and re-nominating already watched titles.</p>
                <p>• <strong>Security Rules & Credential Isolation:</strong> Declarative Cloud Firestore Security Rules (<code>firestore.rules</code>) restricting write access to authenticated users, with API credentials completely isolated via <code>.gitignore</code> and clean <code>firebase-config.example.js</code> templates.</p>
                <p>• <strong>GitHub Repository:</strong> <a href="https://github.com/zambonib/cinevoto" target="_blank" style="color: #39ff14; text-decoration: underline; font-weight: 600;">github.com/zambonib/cinevoto</a></p>
            `
        }
    },

    'meubolso': {
        image: "../static/assets/MeuBolso/MeuBolso_Dashboard.png",
        video: null,
        animation: "../static/assets/MeuBolso/MeuBolso_3.mp4",

        pt: {
            title: "Meu Bolso — Plataforma SaaS de Gestão Financeira Inteligente & FinOps Pessoal",
            subtitle: "💳 Java 21 • Spring Boot 3 • React • Spring Security JWT • Multi-tenancy • WhatsApp API • Oracle DB",
            technologies: "Java 21, Spring Boot 3, Spring Security, JWT, Spring Data JPA, React (Vite), WhatsApp Business API, Oracle DB, MySQL, RESTful APIs, Docker, CI/CD",
            year: "2026",
            description: `
                <p><strong>Resumo do Projeto:</strong> O <strong>Meu Bolso</strong> é uma plataforma SaaS completa de inteligência financeira pessoal e corporativa desenvolvida para entregar controle patrimonial absoluto, previsibilidade orçamentária e automação operacional. Construído com padrões corporativos rigorosos de engenharia de software, o sistema combina um backend de alta performance em <strong>Java 21 com Spring Boot 3</strong>, um frontend moderno e reativo em <strong>React (Vite)</strong> e integração nativa com o <strong>WhatsApp</strong>, permitindo aos usuários acompanhar e registrar transações em tempo real diretamente pelo aplicativo de mensagens mais utilizado do Brasil.</p>

                <p><strong>URL de Produção:</strong> <a href="https://dalzam.com.br/meubolso/" target="_blank" style="color: #38bdf8; text-decoration: underline; font-weight: 700;">dalzam.com.br/meubolso</a></p>

                <p><strong>Principais Funcionalidades & Arquitetura Técnica:</strong></p>

                <video src="../static/assets/MeuBolso/MeuBolso_1.mp4" class="video-float-right" autoplay loop muted playsinline controls></video>

                <p><strong>Backend Corporativo em Java 21 & Spring Boot 3:</strong> Arquitetura orientada a serviços RESTful estruturada sob os princípios <strong>SOLID</strong> e <strong>Clean Architecture</strong>. O backend gerencia o ciclo completo de entidades financeiras (Contas Correntes, Cartões de Crédito, Categorias, Lançamentos e Metas) com DTOs desacoplados, validações reativas e auditoria de transações.</p>

                <p><strong>Segurança & Isolamento Multi-tenant (Spring Security + JWT):</strong> Para garantir privacidade e segurança em um ambiente SaaS compartilhado, implementamos isolamento multi-tenant estrito por usuário. Todas as requisições exigem autenticação via Bearer Token JWT e o <code>SecurityContext</code> injeta o <code>UserPrincipal</code>, garantindo que cada query no banco de dados filtre rigorosamente pelo tenant do usuário logado, com proteção total contra ataques e acesso cruzado.</p>

                <div class="clear" style="margin-bottom: 15px;"></div>

                <video src="../static/assets/MeuBolso/MeuBolso_2.mp4" class="video-float-left" autoplay loop muted playsinline controls></video>

                <p><strong>Gestão Avançada de Cartões de Crédito & Faturas:</strong> Motor inteligente com regras financeiras avançadas: cálculo de limites comprometidos vs disponíveis, datas de corte/fechamento e geração de faturas consolidadas. O sistema projeta faturas futuras com precisão e alerta automaticamente sobre despesas recorrentes.</p>

                <p><strong>Modelagem de Dados Relacional (Oracle DB & MySQL):</strong> Estrutura de dados corporativa normalizada, modelada para alta consistência e integridade referencial. Utiliza o <strong>Spring Data JPA</strong> com consultas analíticas otimizadas, índices balanceados e suporte a múltiplos bancos relacionais corporativos.</p>

                <div class="clear" style="margin-bottom: 15px;"></div>

                <img src="../static/assets/MeuBolso/MeuBolso_WhatsApp.jpeg" class="img-float-right" alt="Integração WhatsApp API">

                <p><strong>Integração com WhatsApp (Automação Conversacional):</strong> Um dos grandes diferenciais operacionais do Meu Bolso é a sua integração com a <strong>WhatsApp Business API</strong> via webhooks no backend Java:</p>
                <p>• <strong>Lançamentos Instantâneos:</strong> O usuário registra receitas ou despesas diretamente por mensagens de texto ou áudio no WhatsApp (ex: <em>"Almoço 45 reais no cartão de crédito"</em>), e o sistema processa, categoriza e consolida a transação no banco de dados em segundos.</p>
                <p>• <strong>Notificações Proativas:</strong> Alertas automatizados de vencimento de faturas, avisos de aproximação de limite orçamentário por categoria e relatórios periódicos de saldo consolidado.</p>
                <p>• <strong>Consulta Rápida de Extrato:</strong> Consulta de saldo e lançamentos do dia diretamente pelo chat, sem necessidade de login manual no navegador.</p>

                <div class="clear" style="margin-bottom: 15px;"></div>

                <img src="../static/assets/MeuBolso/MeuBolso_Dashboard.png" class="img-float-left" alt="Dashboard do Meu Bolso">

                <p><strong>Frontend Moderno em React (Vite) & UX Reativa:</strong> Interface fluida desenvolvida com <strong>React + Vite</strong>, estruturada com componentização limpa e Context API para gerenciar estados globais e alternância de temas Dark/Light. O Dashboard entrega visualização em tempo real de:</p>
                <p>• <strong>Fluxo de Caixa Analítico (12 Meses):</strong> Gráficos dinâmicos de entradas vs saídas com curva de tendência.</p>
                <p>• <strong>Metas Financeiras Inteligentes:</strong> Cálculo de projeção de juros e contagem regressiva de dias para a realização de cada objetivo financeiro.</p>
                <p>• <strong>Importador de Extratos (OFX e Excel):</strong> Módulo no Java para injeção e reconciliação em lote de extratos bancários brutos, eliminando trabalho manual de digitação.</p>

                <div class="clear" style="margin-bottom: 15px;"></div>

                <p><strong>Excelência de Engenharia, Qualidade e DevOps:</strong></p>
                <p>• <strong>Repositório no GitHub:</strong> <a href="https://github.com/zambonib/MeuBolsoEnterprise" target="_blank" style="color: #39ff14; text-decoration: underline; font-weight: 600;">github.com/zambonib/MeuBolsoEnterprise</a></p>
                <p>• <strong>Aplicação em Produção:</strong> <a href="https://dalzam.com.br/meubolso/" target="_blank" style="color: #38bdf8; text-decoration: underline; font-weight: 600;">dalzam.com.br/meubolso</a></p>
            `
        },
        en: {
            title: "Meu Bolso — Smart Financial SaaS & Personal FinOps Platform",
            subtitle: "💳 Java 21 • Spring Boot 3 • React • Spring Security JWT • Multi-tenancy • WhatsApp API • Oracle DB",
            technologies: "Java 21, Spring Boot 3, Spring Security, JWT, Spring Data JPA, React (Vite), WhatsApp Business API, Oracle DB, MySQL, RESTful APIs, Docker, CI/CD",
            year: "2026",
            description: `
                <p><strong>Project Overview:</strong> <strong>Meu Bolso</strong> is a full-fledged financial SaaS platform engineered for absolute wealth visibility, budget predictability, and automated expense operations. Built with enterprise software engineering standards, the system pairs a high-throughput <strong>Java 21 and Spring Boot 3</strong> backend, a reactive <strong>React (Vite)</strong> frontend, and native integration with <strong>WhatsApp</strong>, allowing users to track and log expenses in real time directly from Brazil's most popular messaging channel.</p>

                <p><strong>Production URL:</strong> <a href="https://dalzam.com.br/meubolso/" target="_blank" style="color: #38bdf8; text-decoration: underline; font-weight: 700;">dalzam.com.br/meubolso</a></p>

                <p><strong>Core Capabilities & Technical Architecture:</strong></p>

                <video src="../static/assets/MeuBolso/MeuBolso_1.mp4" class="video-float-right" autoplay loop muted playsinline controls></video>

                <p><strong>Enterprise Backend in Java 21 & Spring Boot 3:</strong> RESTful microservice-ready architecture grounded in <strong>SOLID</strong> and <strong>Clean Architecture</strong> principles. The backend handles the complete lifecycle of financial entities (Bank Accounts, Credit Cards, Categories, Transactions, and Savings Goals) with decoupled DTOs, reactive validation, and auditable event tracking.</p>

                <p><strong>Security & Multi-Tenant Isolation (Spring Security + JWT):</strong> To guarantee privacy and multi-user data segregation across the SaaS ecosystem, we enforced strict multi-tenancy. Every REST endpoint requires Bearer Token JWT authentication, with <code>SecurityContext</code> injecting the authenticated <code>UserPrincipal</code>. Every database query strictly filters by the user tenant, preventing horizontal privilege escalation.</p>

                <div class="clear" style="margin-bottom: 15px;"></div>

                <video src="../static/assets/MeuBolso/MeuBolso_2.mp4" class="video-float-left" autoplay loop muted playsinline controls></video>

                <p><strong>Advanced Credit Card & Invoice Management:</strong> Sophisticated credit engine computing committed vs. available limits, closing statement dates, and consolidated billing cycles. Accurately anticipates future credit obligations with automated recurring expense alerts.</p>

                <p><strong>Relational Data Architecture (Oracle DB & MySQL):</strong> Normalized enterprise schema modeled for high transaction consistency. Leverages <strong>Spring Data JPA</strong> with optimized analytic queries, balanced indexes, and multi-database compatibility across Oracle and MySQL.</p>

                <div class="clear" style="margin-bottom: 15px;"></div>

                <img src="../static/assets/MeuBolso/MeuBolso_WhatsApp.jpeg" class="img-float-right" alt="WhatsApp API Integration">

                <p><strong>Strategic WhatsApp Integration (Conversational Automation):</strong> A standout operational innovation of Meu Bolso is its conversational layer powered by the <strong>WhatsApp Business API</strong> and asynchronous backend webhooks:</p>
                <p>• <strong>Frictionless Transaction Logging:</strong> Users submit expenses or revenue conversationally via text or voice notes on WhatsApp (e.g., <em>"Lunch 45 dollars on credit card"</em>). The backend parses, tags, and records the entry in seconds.</p>
                <p>• <strong>Proactive Alerts & Notifications:</strong> Automated statement closing reminders, payment due alerts, category budget warnings, and scheduled financial digests.</p>
                <p>• <strong>Quick Balance Inquiries:</strong> Instant real-time checks on consolidated cash flow and daily transactions directly in the WhatsApp chat without logging into a browser.</p>

                <div class="clear" style="margin-bottom: 15px;"></div>

                <img src="../static/assets/MeuBolso/MeuBolso_Dashboard.png" class="img-float-left" alt="Meu Bolso Dashboard">

                <p><strong>Modern Frontend in React (Vite) & Reactive UX:</strong> Seamless Single Page Application (SPA) built with <strong>React + Vite</strong>, structured with modular components and Context API for authentication state and Dark/Light Mode. The dashboard delivers real-time visibility into:</p>
                <p>• <strong>12-Month Projected Cash Flow:</strong> Interactive income vs. expense charts with trend trajectory curves.</p>
                <p>• <strong>Smart Savings Goals:</strong> Compound growth projection and countdown days toward milestone completion.</p>
                <p>• <strong>Bank Statement Importer (OFX & Excel):</strong> Automated Java batch processor parsing raw statement files (.ofx, .csv) and reconciling balances with zero manual input.</p>

                <div class="clear" style="margin-bottom: 15px;"></div>

                <p><strong>Software Engineering, Quality & DevOps:</strong></p>
                <p>• <strong>GitHub Repository:</strong> <a href="https://github.com/zambonib/MeuBolsoEnterprise" target="_blank" style="color: #39ff14; text-decoration: underline; font-weight: 600;">github.com/zambonib/MeuBolsoEnterprise</a></p>
                <p>• <strong>Production URL:</strong> <a href="https://dalzam.com.br/meubolso/" target="_blank" style="color: #38bdf8; text-decoration: underline; font-weight: 600;">dalzam.com.br/meubolso</a></p>
            `
        }
    }
,

    'noc': {
        image: "../static/assets/NOC_Prometheus_Grafana/NOC_Prometheus_Grafana.png",
        video: null,
        animation: null,

        pt: {
            title: "NOC Híbrido: Observabilidade em Tempo Real & Monitoramento Cloud (OCI)",
            subtitle: "🖥️ Observabilidade Híbrida • Prometheus • Grafana • Oracle Cloud (OCI) • Proxmox LXC • Hardening de Rede",
            technologies: "Prometheus, Grafana, Oracle Cloud Infrastructure (OCI), Proxmox VE (LXC Ubuntu 24), Node Exporter, Blackbox Exporter, MySQL Monitoring, iptables, OCI Network Security Groups (NSG), Linux",
            year: "2026",
            description: `
                <p><strong>Resumo do Projeto:</strong> Implementação de uma arquitetura completa de observabilidade híbrida (Edge-to-Core) e central de monitoramento <strong>NOC (Network Operations Center)</strong>. O sistema coleta telemetria em tempo real diretamente de um <strong>servidor de produção ativo na Oracle Cloud Infrastructure (OCI)</strong> e centraliza métricas, alertas e dashboards analíticos em um cluster on-premise com <strong>Proxmox VE</strong>, executando em um container LXC isolado (Ubuntu 24.04 LTS) com <strong>Prometheus e Grafana</strong>.</p>

                <p><strong>Desafio de Engenharia: Segurança & Isolamento da Rede para Mitigar Vulnerabilidades:</strong></p>
                <p>O maior desafio técnico do projeto foi estabelecer a coleta de dados sobre a internet pública mantendo <strong>estrito isolamento e mitigação de vulnerabilidades</strong>. Exporters de infraestrutura (como o <code>node_exporter</code> na porta TCP 9100, métricas de processos e probes do Blackbox) expõem dados sensíveis de baixíssimo nível: versões de kernel do Linux, tabela completa de PIDs, mapeamento de memória, rotas de rede, nomes de bancos de dados MySQL e rotas internas. Permitir o acesso público a essas portas cria uma grave superfície de ataque para varreduras automatizadas e exploração de vulnerabilidades.</p>

                <p><strong>Estratégia de Defesa em Profundidade (Defense-in-Depth):</strong></p>
                <p>• <strong>OCI Network Security Groups (NSG) & VCN Ingress Rules:</strong> Configuração de políticas de segurança stateful diretamente na malha virtual da Oracle Cloud. Qualquer tentativa de acesso à porta TCP 9100 vinda da internet genérica é descartada silenciosamente na borda da nuvem, autorizando exclusivamente o tráfego originado no IP estático do HomeLab (<code>/32</code>).</p>
                <p>• <strong>Firewall no Host (iptables & netfilter-persistent):</strong> Camada adicional de proteção aplicada diretamente no kernel Linux da instância de produção. Regras explícitas de whitelist por IP foram persistidas antes da regra padrão de bloqueio (<code>REJECT/DROP</code>), garantindo conformidade mesmo diante de alterações acidentais de roteamento.</p>
                <p>• <strong>Ajuste Fino de Listeners & Resolução de Bloqueios:</strong> Durante as etapas de hardening, um bloqueio de listener restrito a <code>127.0.0.1</code> demonstrou a importância de calibrar a interface de escuta com o firewall externo. A solução unificou segurança máxima contra ameaças globais sem interromper as rotinas de <em>pull</em> periódico do Prometheus.</p>

                <div class="clear" style="margin-bottom: 15px;"></div>

                <img src="../static/assets/NOC_Prometheus_Grafana/NOC_Infraestrutura_Rede.png" class="img-float-right" alt="Painel Grafana - Infraestrutura OCI e Rede">

                <p><strong>Métricas Globais de Infraestrutura & Rede da OCI:</strong></p>
                <p>• <strong>Telemetria do Host em Produção:</strong> Acompanhamento contínuo de uso global de CPU (registrando 70.6% sob carga real), consumo de memória RAM (14%), taxa de ocupação do disco raiz (5.11%) e uptime ininterrupto do servidor (3+ semanas consecutivas).</p>
                <p>• <strong>Top 3 Serviços/Processos com Maior Consumo:</strong> Painel analítico de alta granularidade rastreando instantaneamente os processos mais gulosos do sistema (como instâncias headless do Chrome/Puppeteer para bots, processos Java Spring Boot do Meu Bolso e workers auxiliares).</p>
                <p>• <strong>Latência & Tráfego de Rede:</strong> Monitoramento da latência de resposta HTTP em tempo real (trajeto HomeLab -> OCI) e volumetria de tráfego de download/upload, identificando picos de tráfego e oscilações de rota.</p>
                <p>• <strong>Ciclo de Vida dos Certificados SSL:</strong> Painel proativo com contagem regressiva em dias e semanas para renovação dos certificados HTTPS em todos os domínios corporativos gerenciados (<code>dalzam.com.br</code>).</p>

                <div class="clear" style="margin-bottom: 15px;"></div>

                <img src="../static/assets/NOC_Prometheus_Grafana/NOC_Aplicacoes_Servicos.png" class="img-float-left" alt="Painel Grafana - Aplicações e Serviços em Produção">

                <p><strong>Status Operacional de Aplicações, Chatbot & Banco de Dados:</strong></p>
                <p>• <strong>Healthcheck dos Microserviços:</strong> Visão consolidada estilo "semáforo" (UP/DOWN) para todas as aplicações ativas em produção: Portal Dalzam, Meu Bolso (Web & API REST), Gasto Certo (Web & API), CineVoto e Care Plus.</p>
                <p>• <strong>Monitoramento de Daemons PM2:</strong> Acompanhamento contínuo dos serviços de mensageria em background, incluindo o Chatbot de WhatsApp e o motor de reconhecimento de áudio Vosk.</p>
                <p>• <strong>Engajamento & Métricas de Negócio:</strong> Indicadores de volume de acessos (total de visitas e visitantes únicos por aplicação) e métricas conversacionais do WhatsApp (860+ mensagens processadas e 125 sessões ativas simultâneas).</p>
                <p>• <strong>Volumetria e Saúde do MySQL:</strong> Rastreamento de integridade do serviço de banco de dados relacional e histórico analítico de crescimento dos schemas de produção (<code>gastocerto_db</code>, <code>meubolso</code>, <code>mysql</code>).</p>

                <div class="clear" style="margin-bottom: 15px;"></div>

                <p><strong>Destaque em Engenharia de Infraestrutura & SRE:</strong></p>
                <p>Este projeto traduz a aplicação direta de quase duas décadas de sólida experiência em administração de sistemas Linux, redes corporativas e virtualização Proxmox, integrando boas práticas de SRE (Site Reliability Engineering), observabilidade moderna e mitigação cibernética em ambientes de computação em nuvem.</p>
            `
        },

        en: {
            title: "Hybrid NOC: Real-Time Observability & Cloud Monitoring (OCI)",
            subtitle: "🖥️ Hybrid Observability • Prometheus • Grafana • Oracle Cloud (OCI) • Proxmox LXC • Network Hardening",
            technologies: "Prometheus, Grafana, Oracle Cloud Infrastructure (OCI), Proxmox VE (LXC Ubuntu 24), Node Exporter, Blackbox Exporter, MySQL Monitoring, iptables, OCI Network Security Groups (NSG), Linux",
            year: "2026",
            description: `
                <p><strong>Project Overview:</strong> Implementation of an end-to-end hybrid observability architecture and operational <strong>NOC (Network Operations Center)</strong>. The system collects real-time telemetry directly from an <strong>active production cloud instance hosted on Oracle Cloud Infrastructure (OCI)</strong>, centralizing metrics, alerts, and analytical dashboards into an on-premise <strong>Proxmox VE</strong> cluster running an isolated LXC container (Ubuntu 24.04 LTS) powered by <strong>Prometheus and Grafana</strong>.</p>

                <p><strong>Engineering Challenge: Security & Network Isolation to Mitigate Vulnerabilities:</strong></p>
                <p>The primary architectural challenge was scraping sensitive metrics across the public internet while enforcing <strong>strict network isolation and vulnerability surface reduction</strong>. Telemetry exporters (such as <code>node_exporter</code> on TCP port 9100, process-level collectors, and Blackbox probes) expose low-level operating system internals: exact Linux kernel builds, full process PID tables, memory layouts, internal network routing, and MySQL schema names. Leaving these ports accessible to the public internet presents a critical attack vector for automated port scanners, network reconnaissance, and exploit attempts.</p>

                <p><strong>Defense-in-Depth Implementation:</strong></p>
                <p>• <strong>OCI Network Security Groups (NSG) & VCN Ingress Rules:</strong> Enforced stateful edge security rules within Oracle Cloud's virtual network fabric. All TCP 9100 ingress traffic from the public internet is silently dropped at the cloud border, whitelisting strictly the static external IP address (<code>/32</code>) of the HomeLab monitoring node.</p>
                <p>• <strong>Host-Level Firewall (iptables & netfilter-persistent):</strong> Applied secondary in-kernel packet filtering within the OCI production Linux host. Explicit source-IP accept rules were placed before default <code>REJECT/DROP</code> chains, ensuring continuous security posture even during routing shifts.</p>
                <p>• <strong>Listener Tuning & Incident Recovery:</strong> Handled listener binding calibrations where a restrictive <code>127.0.0.1</code> bind initially blocked remote scraping. Engineered a balanced architecture ensuring full edge protection without disrupting Prometheus pull intervals.</p>

                <div class="clear" style="margin-bottom: 15px;"></div>

                <img src="../static/assets/NOC_Prometheus_Grafana/NOC_Infraestrutura_Rede.png" class="img-float-right" alt="Grafana Dashboard - OCI Infrastructure & Network">

                <p><strong>Global OCI Infrastructure & Network Telemetry:</strong></p>
                <p>• <strong>Production Host Metrics:</strong> Live tracking of global CPU utilization (recording 70.6% under real workload), RAM consumption (14%), root filesystem utilization (5.11%), and continuous server uptime (3+ consecutive weeks).</p>
                <p>• <strong>Top 3 Resource-Heavy Processes:</strong> High-granularity analytical panel actively identifying processes with highest CPU and memory usage (such as headless Chrome/Puppeteer processes for chatbot automation and Java Spring Boot application runtimes).</p>
                <p>• <strong>Network Latency & Throughput:</strong> Sub-second tracking of HTTP probe response latency (HomeLab -> OCI trajectory) and download/upload throughput curves, anticipating route bottlenecks.</p>
                <p>• <strong>SSL Certificate Lifecycle Management:</strong> Proactive countdown timers alerting on certificate expiration dates across all managed domains (<code>dalzam.com.br</code>).</p>

                <div class="clear" style="margin-bottom: 15px;"></div>

                <img src="../static/assets/NOC_Prometheus_Grafana/NOC_Aplicacoes_Servicos.png" class="img-float-left" alt="Grafana Dashboard - Applications & Production Services">

                <p><strong>Operational Status of Microservices, Chatbot & Database:</strong></p>
                <p>• <strong>Microservice Health Checks:</strong> Consolidated status panel (UP/DOWN) for all production endpoints: Dalzam Portal, Meu Bolso (Web & REST API), Gasto Certo (Web & API), CineVoto, and Care Plus.</p>
                <p>• <strong>PM2 Background Daemons:</strong> Continuous telemetry of mission-critical background daemons, including the WhatsApp Business Chatbot and the Vosk speech recognition engine.</p>
                <p>• <strong>User Engagement & Business Analytics:</strong> High-level visibility into traffic trends (total visits and unique visitors per app) and WhatsApp conversational load (860+ messages handled and 125 concurrent active sessions).</p>
                <p>• <strong>MySQL Relational Sizing:</strong> Database daemon availability, overall storage volumetry, and historical data growth tracking across production schemas (<code>gastocerto_db</code>, <code>meubolso</code>, <code>mysql</code>).</p>

                <div class="clear" style="margin-bottom: 15px;"></div>

                <p><strong>Senior Infrastructure & SRE Impact:</strong></p>
                <p>This project leverages nearly two decades of deep hands-on expertise across Linux systems administration, corporate networking, and Proxmox virtualization, bridging operational telemetry with modern SRE principles and enterprise cloud security.</p>
            `
        }
    }
,

    'reformaja': {
        image: "../static/assets/ReformaJa/ReformaJa_Homepage.png",
        video: null,
        animation: null,

        pt: {
            title: "Reforma Já — Inteligência Tributária, Radar Legislativo & Automação Fiscal",
            subtitle: "⚖️ TaxTech • Node.js v20 • Python Scraping • MySQL 8 • Calculadoras IBS/CBS • NFS-e SP (A1/mTLS) • Proxmox → OCI",
            technologies: "Node.js (v20 LTS), Express.js, Python 3.12 (Requests, BeautifulSoup4, PyMySQL, Cryptography), OpenSSL 3 (mTLS + XMLDSig), AES-256-GCM, MySQL 8.0, JWT, BCrypt, Helmet, Tailwind CSS, Proxmox VE, Oracle Cloud (OCI), Nginx, PM2, Git/GitHub",
            year: "2026",
            description: `
                <p><strong>Resumo do Projeto & Dor do Mercado:</strong> O Brasil possui um dos sistemas tributários mais complexos do planeta, com <strong>mais de 40 novas normas fiscais publicadas por dia útil</strong> entre as esferas Federal, Estadual e Municipal, fazendo com que empresas gastem em média <strong>1.500 horas/ano</strong> apenas com obrigações acessórias. Com a chegada da <strong>Reforma Tributária sobre o Consumo (EC 132/2023 e LC 214/2025)</strong> e a convivência simultânea entre os tributos atuais (ICMS, ISS, PIS, COFINS) e o novo IVA Dual (<strong>IBS, CBS e Imposto Seletivo</strong>), nasceu o <strong>Reforma Já</strong>: uma plataforma autônoma de inteligência contábil, monitoramento normativo em tempo real, simuladores oficiais e automação fiscal para contadores e empresários.</p>

                <p><strong>URL em Produção:</strong> <a href="https://dalzam.com.br/reformaja/" target="_blank" style="color: #38bdf8; text-decoration: underline; font-weight: 700;">dalzam.com.br/reformaja</a></p>

                <p><strong>Desenvolvimento, Engenharia & Principais Funcionalidades:</strong></p>

                <img src="../static/assets/ReformaJa/ReformaJa_Indisponibilidade.png" class="img-float-right" alt="Monitoramento de Disponibilidade (Uptime Ticker) detectando instabilidade no DOU">

                <p><strong>Radar Legislativo Multi-Fonte & Uptime Ticker:</strong> Construído com backend em <strong>Node.js (v20 LTS + Express)</strong> e robôs coletores resilientes em <strong>Python</strong> (<code>Requests</code>, <code>BeautifulSoup4</code> e <code>PyMySQL</code>), o sistema monitora continuamente fontes oficiais heterogêneas (DOU, DOE-SP, DOC-SP, Receita Federal, Ministério da Fazenda, PGFN, Gov.br e SEFAZ-SP). O cabeçalho conta com um letreiro ao vivo (<em>Uptime Ticker</em>) que monitora a disponibilidade e latência dos órgãos públicos — alertando imediatamente em vermelho caso algum portal como o DOU fique indisponível ou em timeout.</p>

                <p><strong>Motor de Ingestão Inteligente com Backfill Retroativo:</strong> Caso algum portal governamental saia do ar temporariamente, o robô calcula automaticamente a lacuna de dias desde a última sincronização bem-sucedida e percorre páginas históricas para recuperar 100% das normas sem perdas.</p>

                <div class="clear" style="margin-bottom: 15px;"></div>

                <img src="../static/assets/ReformaJa/ReformaJa_Feeds.png" class="img-float-left" alt="Feeds de Publicações Tributárias traduzidas em linguagem prática">

                <p><strong>Tradução do "Juridiquês" & Filtros por Perfil Fiscal:</strong> Cada norma capturada é estruturada em cards 360° com linguagem clara e acionável (<em>O que mudou</em>, <em>Quem é impactado</em> e <em>O que fazer</em>), permitindo filtrar instantaneamente por Regime Tributário (MEI, Simples Nacional, Lucro Presumido, Lucro Real), Setor Econômico, Esfera e Órgão Regulador, com design <strong>Glassmorphism Claro</strong> responsivo para desktop e mobile.</p>

                <div class="clear" style="margin-bottom: 15px;"></div>

                <img src="../static/assets/ReformaJa/ReformaJa_Calc_CBS.png" class="img-float-right" alt="Calculadoras de Tributos da Reforma: IBS, CBS e DANFSe">

                <p><strong>Calculadoras Oficiais da Reforma Tributária (IBS / CBS / DANFSe):</strong> Módulo interativo baseado nos algoritmos oficiais de código aberto da <strong>Receita Federal e Serpro (LC 214/2025)</strong>, oferecendo:</p>
                <p>• <strong>Regime Regular (Lucro Real/Presumido):</strong> Simulação de alíquotas de referência, período de transição 2026, reduções de 30%/60%/100% e Imposto Seletivo (IS).</p>
                <p>• <strong>Simples Nacional & Créditos B2B:</strong> Comparativo estratégico entre recolher no DAS Unificado ou destacar IBS/CBS por fora para manter competitividade em vendas B2B.</p>
                <p>• <strong>Simulador DANFSe:</strong> Espelho visual da nova nota fiscal de serviços com impressão direta.</p>

                <div class="clear" style="margin-bottom: 15px;"></div>

                <img src="../static/assets/ReformaJa/ReformaJa_NFSe.png" class="img-float-left" alt="Integração WebService NFS-e Prefeitura de São Paulo com Certificado A1">

                <p><strong>Integração WebService NFS-e São Paulo (Certificado A1, AES-256-GCM & mTLS):</strong> Um dos maiores desafios técnicos do projeto foi integrar diretamente ao WebService SOAP oficial da Prefeitura de São Paulo (<code>lotenfe.asmx</code>) sem depender de APIs pagas de terceiros. Implementamos um cofre criptografado em <strong>AES-256-GCM</strong> (armazenado fora da área pública) para o <strong>Certificado Digital A1 (<code>.pfx</code>/<code>.p12</code>)</strong> do contador, com suporte a certificados ICP-Brasil legados no OpenSSL 3, autenticação mútua <strong>mTLS</strong> e assinatura digital <strong>XMLDSig (RSA-SHA1)</strong> para consulta e download oficial de NFS-e em XML e CSV.</p>

                <div class="clear" style="margin-bottom: 15px;"></div>

                <img src="../static/assets/ReformaJa/ReformaJa_Moderacao.png" class="img-float-right" alt="Painel Administrativo - Feeds e Moderação de Relevância">

                <p><strong>Painel Administrativo, Curadoria & Inteligência Comercial B2B:</strong> Protegido com autenticação <strong>JWT</strong>, senhas em <strong>BCrypt</strong>, <strong>Helmet</strong> e <em>Rate Limiting</em>, o painel entrega governança total ao contador:</p>
                <p>• <strong>Moderação Inteligente & Blacklist:</strong> Liberação automática de normas relevantes com filtro dinâmico de palavras-chave ignoradas e <strong>ciclo de vida configurável</strong> (padrão 90 dias com arquivamento automático).</p>
                <p>• <strong>Analytics Consolidado por IP Único & Leads B2B:</strong> Monitoramento de visitantes online, termos buscados, interesses por IP e gestão de diagnósticos fiscais com contato direto via WhatsApp.</p>

                <div class="clear" style="margin-bottom: 15px;"></div>

                <img src="../static/assets/ReformaJa/ReformaJa_BaseConhecimento.png" class="img-float-left" alt="Base de Conhecimento Tributário e FAQ">

                <p><strong>Base de Conhecimento (FAQ) & Tags de Aplicabilidade:</strong> Módulo completo para o escritório publicar orientações práticas, base legal (EC 132/2023, resoluções CGSN, NFTS) e gerenciar dinamicamente as tags de enquadramento fiscal da plataforma.</p>

                <div class="clear" style="margin-bottom: 15px;"></div>

                <p><strong>Controle de Versões, Homologação (Proxmox) & Deploy em Produção (OCI):</strong></p>
                <p>• <strong>Versionamento Disciplinado (Git & GitHub):</strong> Todo o ciclo de evolução do Reforma Já — desde o MVP inicial até os módulos de Calculadoras RTC e PoC de NFS-e — foi gerenciado via <strong>Git/GitHub</strong> com commits rastreáveis, documentação viva em <code>README.md</code> e proteção rigorosa no <code>.gitignore</code> impedindo o versionamento acidental de segredos, cofres (<code>.vault/</code>) e certificados digitais (<code>*.pfx</code> / <code>*.p12</code>).</p>
                <p>• <strong>Ambiente de Homologação no Proxmox VE:</strong> Antes de qualquer publicação, todas as novas funcionalidades, testes de scraping e provas de conceito (como a integração SOAP/mTLS da Prefeitura de SP) são desenvolvidas e validadas em uma <strong>Máquina Virtual Ubuntu dedicada rodando no cluster Proxmox VE on-premise</strong>, espelhando o comportamento real de banco e serviços.</p>
                <p>• <strong>Deploy em Produção na Oracle Cloud (OCI):</strong> Após homologado no Proxmox e versionado na branch <code>main</code> do GitHub, o código é promovido para o servidor de produção na <strong>Oracle Cloud Infrastructure (OCI)</strong> via <code>git pull</code>, rodando sob <strong>Nginx (Reverse Proxy no subcaminho <code>/reformaja/</code>)</strong>, gerenciamento de processos via <strong>PM2</strong> (coexistindo com outras aplicações críticas como o Meu Bolso e Bots de WhatsApp com zero downtime), rotinas automatizadas no <strong>Cron</strong> e banco de dados <strong>MySQL 8.0</strong> isolado (<code>db_reformaja</code>).</p>

                <p><strong>Links Oficiais do Projeto:</strong></p>
                <p>• <strong>Repositório no GitHub:</strong> <a href="https://github.com/zambonib/reformaja" target="_blank" style="color: #39ff14; text-decoration: underline; font-weight: 600;">github.com/zambonib/reformaja</a></p>
                <p>• <strong>Aplicação em Produção:</strong> <a href="https://dalzam.com.br/reformaja/" target="_blank" style="color: #38bdf8; text-decoration: underline; font-weight: 600;">dalzam.com.br/reformaja</a></p>
            `
        },

        en: {
            title: "Reforma Já — Tax Intelligence, Legislative Radar & Fiscal Automation",
            subtitle: "⚖️ TaxTech • Node.js v20 • Python Scraping • MySQL 8 • IBS/CBS Calculators • SP NFS-e (A1/mTLS) • Proxmox → OCI",
            technologies: "Node.js (v20 LTS), Express.js, Python 3.12 (Requests, BeautifulSoup4, PyMySQL, Cryptography), OpenSSL 3 (mTLS + XMLDSig), AES-256-GCM, MySQL 8.0, JWT, BCrypt, Helmet, Tailwind CSS, Proxmox VE, Oracle Cloud (OCI), Nginx, PM2, Git/GitHub",
            year: "2026",
            description: `
                <p><strong>Project Overview & Market Pain:</strong> Brazil operates one of the most complex tax systems in the world, publishing <strong>over 40 new fiscal regulations every business day</strong> across Federal, State, and Municipal levels, requiring companies to spend an average of <strong>1,500 hours/year</strong> on tax compliance. With the arrival of Brazil's <strong>Consumption Tax Reform (EC 132/2023 & LC 214/2025)</strong> and the dual transition period combining legacy taxes (ICMS, ISS, PIS, COFINS) with the new Dual VAT (<strong>IBS, CBS, and Selective Tax</strong>), <strong>Reforma Já</strong> was engineered as an autonomous tax intelligence hub, real-time legislative radar, official simulator, and fiscal automation platform for accountants and business owners.</p>

                <p><strong>Production URL:</strong> <a href="https://dalzam.com.br/reformaja/" target="_blank" style="color: #38bdf8; text-decoration: underline; font-weight: 700;">dalzam.com.br/reformaja</a></p>

                <p><strong>Engineering & Core Capabilities:</strong></p>

                <img src="../static/assets/ReformaJa/ReformaJa_Indisponibilidade.png" class="img-float-right" alt="Real-time Uptime Ticker catching government portal downtime">

                <p><strong>Multi-Source Legislative Radar & Live Uptime Ticker:</strong> Powered by a <strong>Node.js (v20 LTS + Express)</strong> backend and resilient <strong>Python</strong> scraping bots (<code>Requests</code>, <code>BeautifulSoup4</code>, <code>PyMySQL</code>), the platform continuously monitors heterogeneous official gazettes and portals (DOU, DOE-SP, DOC-SP, Federal Revenue, Ministry of Finance, PGFN, Gov.br, and SEFAZ-SP). A live header <em>Uptime Ticker</em> tracks availability and latency of public portals—instantly flagging outages or timeouts in real time.</p>

                <p><strong>Smart Ingestion Engine with Retroactive Backfill:</strong> Whenever an external government portal goes offline, the ingestion engine automatically calculates the gap in days since the last successful sync and crawls historical pages to guarantee 100% regulatory coverage with zero missed norms.</p>

                <div class="clear" style="margin-bottom: 15px;"></div>

                <img src="../static/assets/ReformaJa/ReformaJa_Feeds.png" class="img-float-left" alt="Tax Publication Feeds translated into actionable guidance">

                <p><strong>Actionable Tax Intelligence & Profile Filtering:</strong> Complex legal jargon is translated into structured 360° cards (<em>What changed</em>, <em>Who is impacted</em>, and <em>Action required</em>), filterable by Tax Regime (MEI, Simples Nacional, Presumed Profit, Real Profit), Economic Sector, and Regulatory Agency, wrapped in a responsive <strong>Light Glassmorphism</strong> UI.</p>

                <div class="clear" style="margin-bottom: 15px;"></div>

                <img src="../static/assets/ReformaJa/ReformaJa_Calc_CBS.png" class="img-float-right" alt="Tax Reform Calculators: IBS, CBS, and DANFSe">

                <p><strong>Official Tax Reform Calculators (IBS / CBS / DANFSe):</strong> Interactive simulation suite built upon the official open-source algorithms from <strong>Receita Federal and Serpro (LC 214/2025)</strong>:</p>
                <p>• <strong>Regular Regime:</strong> Reference rates, 2026 transition test phase, 30%/60%/100% rate reductions, and Selective Tax (IS).</p>
                <p>• <strong>Simples Nacional & B2B Credits:</strong> Strategic comparison between Unified DAS vs. separate IBS/CBS payment to preserve B2B tax-credit competitiveness.</p>
                <p>• <strong>DANFSe Simulator:</strong> Live visual invoice preview with print support.</p>

                <div class="clear" style="margin-bottom: 15px;"></div>

                <img src="../static/assets/ReformaJa/ReformaJa_NFSe.png" class="img-float-left" alt="São Paulo Municipality NFS-e WebService Integration with A1 Digital Certificate">

                <p><strong>São Paulo NFS-e SOAP Integration (A1 Digital Certificate, AES-256-GCM & mTLS):</strong> A key engineering milestone was integrating directly with São Paulo's official SOAP WebService (<code>lotenfe.asmx</code>) without paid third-party intermediaries. We engineered an encrypted <strong>AES-256-GCM vault</strong> (stored outside the public web root) for the accountant's <strong>ICP-Brasil A1 Digital Certificate (<code>.pfx</code>/<code>.p12</code>)</strong>, supporting legacy OpenSSL 3 ciphers, <strong>mTLS</strong> mutual authentication, and <strong>XMLDSig (RSA-SHA1)</strong> digital signatures to query and export issued/received invoices in XML and CSV.</p>

                <div class="clear" style="margin-bottom: 15px;"></div>

                <img src="../static/assets/ReformaJa/ReformaJa_Moderacao.png" class="img-float-right" alt="Admin Panel - Feeds and Relevance Moderation">

                <p><strong>Admin Panel, Automated Curation & B2B Commercial Analytics:</strong> Secured via <strong>JWT</strong>, <strong>BCrypt</strong>, <strong>Helmet</strong>, and Rate Limiting:</p>
                <p>• <strong>Smart Moderation & Blacklist:</strong> Auto-publishes relevant tax norms while filtering out noise via dynamic admin-managed ignored keywords and configurable <strong>90-day lifecycle expiration</strong>.</p>
                <p>• <strong>Unique-IP Analytics & B2B Leads:</strong> Tracks active online visitors, search terms, consolidated per-IP interest profiles, and fiscal diagnostic leads with 1-click WhatsApp outreach.</p>

                <div class="clear" style="margin-bottom: 15px;"></div>

                <img src="../static/assets/ReformaJa/ReformaJa_BaseConhecimento.png" class="img-float-left" alt="Tax Knowledge Base and FAQ">

                <p><strong>Knowledge Base (FAQ) & Applicability Tags:</strong> Full CMS for publishing practical accounting guidance, legal references (EC 132/2023, CGSN resolutions, NFTS), and dynamically managing applicability tags across the portal.</p>

                <div class="clear" style="margin-bottom: 15px;"></div>

                <p><strong>Version Control, Staging (Proxmox) & Production Deployment (OCI):</strong></p>
                <p>• <strong>Disciplined Versioning (Git & GitHub):</strong> Every iteration—from initial MVP to RTC Calculators and NFS-e PoC—was managed through <strong>Git/GitHub</strong> with clean commit history, live <code>README.md</code> documentation, and strict <code>.gitignore</code> rules protecting vaults (<code>.vault/</code>) and digital certificates (<code>*.pfx</code> / <code>*.p12</code>) from ever leaking into source control.</p>
                <p>• <strong>Homologation Environment on Proxmox VE:</strong> All new features, scraper adjustments, and cryptographic PoCs (such as the SOAP/mTLS São Paulo integration) are first built and validated inside a dedicated <strong>Ubuntu VM on an on-premise Proxmox VE cluster</strong> mirroring production behavior.</p>
                <p>• <strong>Production Deploy on Oracle Cloud (OCI):</strong> Once validated in Proxmox and merged to <code>origin/main</code>, releases are deployed to an <strong>Oracle Cloud Infrastructure (OCI)</strong> Ubuntu server via <code>git pull</code>, served through <strong>Nginx Reverse Proxy (<code>/reformaja/</code> subpath)</strong>, orchestrated by <strong>PM2</strong> (coexisting with zero downtime alongside Meu Bolso and WhatsApp bots), scheduled via <strong>Cron</strong>, and backed by an isolated <strong>MySQL 8.0</strong> database (<code>db_reformaja</code>).</p>

                <p><strong>Official Project Links:</strong></p>
                <p>• <strong>GitHub Repository:</strong> <a href="https://github.com/zambonib/reformaja" target="_blank" style="color: #39ff14; text-decoration: underline; font-weight: 600;">github.com/zambonib/reformaja</a></p>
                <p>• <strong>Production URL:</strong> <a href="https://dalzam.com.br/reformaja/" target="_blank" style="color: #38bdf8; text-decoration: underline; font-weight: 600;">dalzam.com.br/reformaja</a></p>
            `
        }
    },

    'ecoenergy': {
        image: "../static/assets/EcoEnergy_ESG/EcoEnergy_Swagger.png",
        video: null,
        animation: null,

        pt: {
            title: "EcoEnergy ESG API — Eficiência Energética & Telemetria IoT (.NET 8)",
            subtitle: "🌿 Meu Primeiro Projeto em .NET 8 • Global Solution CitizenTech FIAP • Swagger OpenAPI • JWT + RBAC • xUnit • Docker",
            technologies: "C#, .NET 8 (ASP.NET Core Web API), Entity Framework Core, SQL Server 2022, In-Memory DB, MVVM, AutoMapper, JWT Bearer & RBAC, Swagger / OpenAPI 3.0, xUnit & Moq, RFC 7807, Docker & Docker Compose, Postman / Insomnia",
            year: "2026",
            description: `
                <p><strong>Resumo & Marco Técnico (Primeiro Projeto em .NET 8):</strong> A <strong>EcoEnergy ESG API</strong> marca meu primeiro projeto corporativo desenvolvido em <strong>C# e .NET 8 (ASP.NET Core Web API)</strong>, criado no contexto do <strong>Global Solution CitizenTech da FIAP</strong>. O objetivo foi unir boas práticas de engenharia de software de nível de produção a um propósito concreto de sustentabilidade e governança energética.</p>

                <p><strong>A Dor do Mercado & O Desafio ESG:</strong> Organizações e infraestruturas urbanas enfrentam hoje um inimigo invisível: o <strong>desperdício silencioso de energia</strong>. A falta de visibilidade em tempo real sobre o consumo elétrico, a ausência de alertas proativos quando limites sustentáveis são rompidos e a manutenção de equipamentos ligados ou em <em>stand-by</em> mesmo ociosos elevam drasticamente os custos operacionais (OpEx) e a pegada de carbono corporativa. Em um mercado cada vez mais exigente por métricas <strong>ESG (Environmental, Social, and Governance)</strong> auditáveis, transformar telemetria bruta em ação automatizada deixou de ser diferencial para se tornar necessidade.</p>

                <p><strong>A Solução & Interface Interativa (Swagger / OpenAPI 3.0):</strong></p>
                <p>Projetamos uma Web API RESTful versionada (<code>/api/v1/...</code>) estruturada sobre o padrão <strong>MVVM + Clean Architecture</strong> (Controllers, ViewModels, AutoMapper, Services, Repositories e Models), documentada de ponta a ponta via <strong>Swagger UI (OpenAPI 3.0)</strong> com autenticação <strong>Bearer JWT</strong> integrada diretamente na interface gráfica para testes imediatos dos 15 endpoints:</p>
                <p>• <strong>Monitoramento e Telemetria IoT:</strong> Ingestão de consumo de dispositivos IoT com consultas otimizadas (<code>AsNoTracking()</code>), paginação server-side (<code>Skip</code>/<code>Take</code>) e metadados HATEOAS (<code>previousPageUrl</code>, <code>nextPageUrl</code>).</p>
                <p>• <strong>Alertas Automáticos de Violação de Limites:</strong> Motor de regras que avalia a potência e o consumo acumulado frente ao limite sustentável (<code>LimiteConsumoKwh</code>), disparando alertas imediatos com fluxo de resolução e auditoria.</p>
                <p>• <strong>Desligamento Inteligente (<em>Eco-Shutdown</em>):</strong> Endpoints dedicados para corte remoto individual ou varredura automatizada em lote de equipamentos ociosos, registrando energia poupada e redução de emissões.</p>
                <p>• <strong>Dashboard ESG & Pegada de Carbono:</strong> Cálculo automático das emissões equivalentes (<strong>tCO₂e</strong>) utilizando os fatores oficiais do Sistema Interligado Nacional (SIN).</p>
                <p>• <strong>Segurança (JWT + RBAC) & Tratamento Global:</strong> Controle de acesso por perfis (<code>operador</code>, <code>analista</code> e <code>gerente</code>) e middleware global de exceções no padrão <strong>RFC 7807 (Problem Details)</strong>.</p>

                <div class="clear" style="margin-bottom: 15px;"></div>

                <img src="../static/assets/EcoEnergy_ESG/EcoEnergy_Swagger.png" class="img-float-right" alt="Interface Gráfica do Swagger UI - EcoEnergy ESG API em .NET 8">

                <p><strong>Desafios Técnicos Superados na Jornada com .NET 8:</strong></p>
                <p>• <strong>1. Conflito de Versões de SDK & CLI (.NET 8 vs .NET 10):</strong> Parte da equipe utilizava SDKs mais recentes (.NET 10), fazendo o <code>dotnet-ef</code> global baixar uma versão incompatível com o alvo <code>net8.0</code>. Padronizamos o <code>TargetFramework</code> em <code>net8.0</code>, fixamos o <code>dotnet-ef</code> na versão <code>8.0.10</code> e isolamos a execução em container Docker oficial (<code>mcr.microsoft.com/dotnet/aspnet:8.0</code>).</p>
                <p>• <strong>2. Migrações EF Core em Tempo de Design:</strong> O Entity Framework Core exigia uma conexão ativa para gerar migrations localmente. Implementamos <code>IDesignTimeDbContextFactory&lt;DatabaseContext&gt;</code>, desacoplando o <em>design-time</em> e gerando também o script SQL completo para implantação.</p>
                <p>• <strong>3. Banco de Dados Híbrido (SQL Server 2022 + In-Memory):</strong> Para conciliar persistência relacional corporativa com agilidade de avaliação, estruturamos suporte configurável no <code>appsettings.json</code> para rodar em <strong>SQL Server 2022</strong> (via Docker Compose) ou em modo <strong>In-Memory</strong> com <em>seed</em> automático.</p>
                <p>• <strong>4. Testabilidade Ponta a Ponta (16/16 Testes xUnit):</strong> Estruturamos o <code>DbContext</code> com <code>virtual DbSet</code> para viabilizar mocks limpos com <strong>Moq</strong> e testes de integração HTTP reais usando <code>WebApplicationFactory&lt;Program&gt;</code>, validando autenticação JWT, versionamento e respostas 200 OK em todos os controllers.</p>

                <div class="clear" style="margin-bottom: 15px;"></div>

                <p><strong>Resultados & Entregáveis:</strong> Build concluído com <strong>0 erros</strong>, <strong>16/16 testes automatizados aprovados</strong>, containerização pronta com <strong>Dockerfile multi-stage</strong> e <strong>Docker Compose</strong>, coleções prontas para <strong>Postman</strong> e <strong>Insomnia</strong> e interface gráfica interativa no <strong>Swagger UI</strong>.</p>
            `
        },

        en: {
            title: "EcoEnergy ESG API — Energy Efficiency & IoT Telemetry (.NET 8)",
            subtitle: "🌿 My First .NET 8 Project • FIAP Global Solution CitizenTech • Swagger OpenAPI • JWT + RBAC • xUnit • Docker",
            technologies: "C#, .NET 8 (ASP.NET Core Web API), Entity Framework Core, SQL Server 2022, In-Memory DB, MVVM, AutoMapper, JWT Bearer & RBAC, Swagger / OpenAPI 3.0, xUnit & Moq, RFC 7807, Docker & Docker Compose, Postman / Insomnia",
            year: "2026",
            description: `
                <p><strong>Overview & Milestone (First .NET 8 Project):</strong> The <strong>EcoEnergy ESG API</strong> is my first enterprise project built with <strong>C# and .NET 8 (ASP.NET Core Web API)</strong>, engineered for the <strong>FIAP Global Solution CitizenTech</strong> challenge. It combines production-grade software architecture with tangible environmental sustainability and energy governance.</p>

                <p><strong>Market Pain & The ESG Challenge:</strong> Modern companies and smart cities face an invisible drain: <strong>silent energy waste</strong>. Lack of real-time power visibility, absence of proactive threshold alerts, and idle or stand-by equipment left running inflate operating costs (OpEx) and corporate carbon footprints. As investors and regulators increasingly demand auditable <strong>ESG (Environmental, Social, and Governance)</strong> metrics, converting raw IoT telemetry into automated energy reduction has become business-critical.</p>

                <p><strong>Solution & Interactive Swagger UI (OpenAPI 3.0):</strong></p>
                <p>We designed a versioned RESTful Web API (<code>/api/v1/...</code>) following <strong>MVVM + Clean Architecture</strong> (Controllers, ViewModels, AutoMapper, Services, Repositories, Models), fully documented via <strong>Swagger UI (OpenAPI 3.0)</strong> with built-in <strong>Bearer JWT</strong> authorization to test all 15 endpoints directly in the browser:</p>
                <p>• <strong>IoT Telemetry & Monitoring:</strong> High-efficiency telemetry ingestion using <code>AsNoTracking()</code>, server-side pagination (<code>Skip</code>/<code>Take</code>), and HATEOAS metadata (<code>previousPageUrl</code>, <code>nextPageUrl</code>).</p>
                <p>• <strong>Automated Threshold Alerts:</strong> Rules engine evaluating live consumption against sustainable limits (<code>LimiteConsumoKwh</code>), raising immediate alerts with full resolution tracking.</p>
                <p>• <strong>Smart Idle Shutdown (<em>Eco-Shutdown</em>):</strong> Dedicated endpoints for remote single-device cutoff or automated batch sweeps of idle equipment, logging saved energy and carbon reduction.</p>
                <p>• <strong>ESG Carbon Footprint Analytics:</strong> Automated calculation of CO₂ equivalent emissions (<strong>tCO₂e</strong>) using official Brazilian National Interconnected System (SIN) emission factors.</p>
                <p>• <strong>Security (JWT + RBAC) & Error Handling:</strong> Role-based access control (<code>operador</code>, <code>analista</code>, <code>gerente</code>) and global exception middleware compliant with <strong>RFC 7807 (Problem Details)</strong>.</p>

                <div class="clear" style="margin-bottom: 15px;"></div>

                <img src="../static/assets/EcoEnergy_ESG/EcoEnergy_Swagger.png" class="img-float-right" alt="Swagger UI Interface - EcoEnergy ESG API in .NET 8">

                <p><strong>Engineering Challenges Overcome in .NET 8:</strong></p>
                <p>• <strong>1. SDK & CLI Version Conflicts (.NET 8 vs .NET 10):</strong> Team members running newer .NET 10 SDKs hit runtime mismatches with global <code>dotnet-ef</code> targeting <code>net8.0</code>. Solved by standardizing <code>&lt;TargetFramework&gt;net8.0&lt;/TargetFramework&gt;</code>, pinning <code>dotnet-ef 8.0.10</code>, and isolating execution with official Docker images (<code>mcr.microsoft.com/dotnet/aspnet:8.0</code>).</p>
                <p>• <strong>2. Design-Time EF Core Migrations:</strong> Implemented <code>IDesignTimeDbContextFactory&lt;DatabaseContext&gt;</code> to decouple migration generation from local active database instances, alongside generating the full SQL deployment script.</p>
                <p>• <strong>3. Hybrid Database Architecture (SQL Server 2022 + In-Memory):</strong> Configurable switching via <code>appsettings.json</code> between production <strong>SQL Server 2022</strong> (Docker Compose) and seeded <strong>In-Memory</strong> mode for zero-friction evaluation.</p>
                <p>• <strong>4. End-to-End Testability (16/16 xUnit Tests):</strong> Structured <code>DbContext</code> with <code>virtual DbSet</code> for clean <strong>Moq</strong> unit tests and real HTTP pipeline integration tests with <code>WebApplicationFactory&lt;Program&gt;</code> verifying JWT auth, versioning, and 200 OK responses across every controller.</p>

                <div class="clear" style="margin-bottom: 15px;"></div>

                <p><strong>Results & Deliverables:</strong> Delivered with <strong>0 build errors</strong>, <strong>16/16 automated xUnit tests passing</strong>, <strong>multi-stage Dockerfile</strong> + <strong>Docker Compose</strong>, ready-to-import <strong>Postman/Insomnia</strong> collections, and interactive <strong>Swagger UI</strong> documentation.</p>
            `
        }
    },

    'assinaja': {
        image: "../static/assets/AssinaJa/AssinaJa_Dashboard.png",
        video: null,
        animation: null,

        pt: {
            title: "AssinaJÁ — App Mobile Nativo de Assinatura Eletrônica & Digital de Documentos",
            subtitle: "✒️ Challenge FIAP • Android Nativo • Kotlin • Jetpack Compose • Room (SQLite) • Engine PDF Forense (SHA-256)",
            technologies: "Kotlin, Android Nativo, Jetpack Compose, Material Design 3, Navigation Compose, Room (SQLite), MVVM, Repository Pattern, Retrofit (API-ready), PdfRenderer, PdfDocument, Canvas, SHA-256 (MessageDigest)",
            year: "2026",
            description: `
                <p><strong>Resumo do Projeto & Desafio FIAP:</strong> O <strong>AssinaJÁ</strong> é um aplicativo Android nativo desenvolvido em <strong>Kotlin e Jetpack Compose</strong> para o <strong>Challenge da FIAP</strong>, criado para resolver a burocracia e lentidão na formalização e assinatura de documentos técnicos e corporativos em formato PDF. Projetado com arquitetura <em>mobile-first</em> e identidade visual própria (Vinho Nobre e Dourado Champagne), o app permite conduzir todo o ciclo de vida documental — do upload ao manifesto forense final — diretamente na palma da mão.</p>

                <p><strong>A Dor do Mercado:</strong> Empresas perdem tempo precioso e travam fluxos operacionais com aprovações manuais, plataformas legadas engessadas com custos proibitivos por envelope e experiências mobile precárias — onde PDFs técnicos ficam desconfigurados, carimbos saem desalinhados e falta rastreabilidade jurídica confiável ponta a ponta.</p>

                <img src="../static/assets/AssinaJa/AssinaJa_Login.png" class="img-float-right" alt="Tela de Login e Autenticação do AssinaJÁ">

                <p><strong>Acesso Multi-Perfil, Isolamento & Conformidade Legal:</strong></p>
                <p>• <strong>Perfis Gestor (Admin) e Signatário:</strong> Login unificado com isolamento estrito de documentos por usuário e troca rápida de credenciais para validação do fluxo corporativo.</p>
                <p>• <strong>Validade Jurídica (MP 2.200-2/2001 & Lei nº 14.063/2020):</strong> Suporte às modalidades de <strong>Assinatura Eletrônica Simples</strong> (login, timestamp e Hash SHA-256), <strong>Avançada</strong> (rubrica manuscrita em Canvas + 2FA) e <strong>Qualificada ICP-Brasil</strong> (Certificado A1/A3 + PIN).</p>

                <div class="clear" style="margin-bottom: 15px;"></div>

                <img src="../static/assets/AssinaJa/AssinaJa_Campos_PDF.png" class="img-float-left" alt="Wizard Etapa 3 - Posicionamento Drag & Drop e Redimensionamento de Campos no PDF">

                <p><strong>Wizard Guiado em 4 Etapas & Posicionamento Tátil no PDF:</strong></p>
                <p>• <strong>1. Importação & Integridade:</strong> Seleção de PDFs técnicos do dispositivo com validação via <code>PdfRenderer</code> e cálculo imediato de <strong>Hash SHA-256</strong>.</p>
                <p>• <strong>2. Gestão de Signatários & Papéis:</strong> Classificação dinâmica (<code>Contratante</code>, <code>Contratado</code>, <code>Testemunha</code>) com cadastro e edição diretamente no app.</p>
                <p>• <strong>3. Posicionamento Drag & Drop + Redimensionamento:</strong> O gestor arrasta e redimensiona campos de <strong>Assinatura</strong> e <strong>Rubrica</strong> diretamente sobre as cláusulas e diagramas do PDF, com alça tátil de 3 riscos e trava inteligente de margens. As coordenadas são persistidas de forma relativa e normalizada (<code>0.0</code> a <code>1.0</code>), preservando a exatidão em qualquer resolução de tela.</p>
                <p>• <strong>4. Disparo Idempotente:</strong> Revisão completa antes do envio com controle de idempotência (<code>dispatchIdempotencyKey</code>) evitando duplicidades.</p>

                <div class="clear" style="margin-bottom: 15px;"></div>

                <img src="../static/assets/AssinaJa/AssinaJa_Documento_Assinado.png" class="img-float-right" alt="Documento Técnico Assinado com Hash SHA-256 e Protocolo">

                <p><strong>Engine Nativa de Estampa Forense & Manifesto de Auditoria:</strong></p>
                <p>• <strong>Carimbo Inteligente Automático:</strong> Ao assinar com traço manuscrito na tela, o motor nativo (<code>PdfDocument</code> + <code>Canvas</code>) grava visualmente a assinatura no PDF real injetando automaticamente <strong>CPF, data/hora e trecho do Hash SHA-256</strong>, eliminando erros de preenchimento manual.</p>
                <p>• <strong>Versionamento & Manifesto Final:</strong> Controle de versões (<code>v1</code>, <code>v2</code>...), anexo automático da <strong>Página de Manifesto de Assinaturas e Trilha de Auditoria</strong> quando todos concluem, visualização em tela cheia com <em>pinch-to-zoom</em> e exportação direta para a pasta Downloads do Android.</p>

                <div class="clear" style="margin-bottom: 15px;"></div>

                <p><strong>Desafios de Engenharia Mobile Superados:</strong></p>
                <p>• <strong>Renderização PDF Nativa sem WebViews:</strong> Uso direto das APIs <code>PdfRenderer</code> e <code>PdfDocument</code> do Android para garantir alta nitidez vetorial em documentos técnicos multipáginas sem perda de DPI.</p>
                <p>• <strong>Edge-to-Edge & WindowInsets no Jetpack Compose:</strong> Calibração fina de espaçamentos e rodapé elevado no visualizador de PDF para impedir sobreposição com a barra de gestos do Android.</p>
                <p>• <strong>Arquitetura Escalável (Offline-First → API-Ready):</strong> Persistência local estruturada em <strong>Room (SQLite)</strong> com padrão <strong>MVVM + Repository</strong> e interface Retrofit pronta para plugar em microsserviços REST na nuvem sem alterar a camada de UI.</p>
            `
        },

        en: {
            title: "AssinaJÁ — Native Android Digital Document Signature App",
            subtitle: "✒️ FIAP Challenge • Native Android • Kotlin • Jetpack Compose • Room (SQLite) • Forensic PDF Engine (SHA-256)",
            technologies: "Kotlin, Native Android, Jetpack Compose, Material Design 3, Navigation Compose, Room (SQLite), MVVM, Repository Pattern, Retrofit (API-ready), PdfRenderer, PdfDocument, Canvas, SHA-256 (MessageDigest)",
            year: "2026",
            description: `
                <p><strong>Project Overview & FIAP Challenge:</strong> <strong>AssinaJÁ</strong> is a native Android application built with <strong>Kotlin and Jetpack Compose</strong> for the <strong>FIAP Challenge</strong>, engineered to eliminate friction in signing technical and corporate PDF documents. Designed with a <em>mobile-first</em> architecture and a refined brand identity (Deep Wine & Champagne Gold), the app delivers the entire document signing lifecycle—from PDF ingestion to forensic audit trails—directly on mobile devices.</p>

                <p><strong>Market Pain:</strong> Companies lose valuable executive hours and stall deal closures due to slow manual approvals, rigid legacy platforms with high per-envelope fees, and poor mobile webviews where technical PDFs break, stamps misalign, and end-to-end legal traceability is lacking.</p>

                <img src="../static/assets/AssinaJa/AssinaJa_Login.png" class="img-float-right" alt="AssinaJÁ Login and Authentication Screen">

                <p><strong>Multi-Role Access, Isolation & Legal Compliance:</strong></p>
                <p>• <strong>Manager (Admin) & Signer Roles:</strong> Unified login with strict per-user document isolation and quick credential switching for corporate workflow validation.</p>
                <p>• <strong>Brazilian Legal Compliance (MP 2.200-2/2001 & Law 14.063/2020):</strong> Supports <strong>Simple Electronic Signatures</strong> (login, timestamp, SHA-256 hash), <strong>Advanced Signatures</strong> (handwritten Canvas signature + 2FA), and <strong>Qualified ICP-Brasil Digital Signatures</strong> (A1/A3 Certificate + PIN).</p>

                <div class="clear" style="margin-bottom: 15px;"></div>

                <img src="../static/assets/AssinaJa/AssinaJa_Campos_PDF.png" class="img-float-left" alt="Wizard Step 3 - Drag & Drop and Resizable Signature Fields on PDF">

                <p><strong>4-Step Guided Wizard & Tactile PDF Field Placement:</strong></p>
                <p>• <strong>1. PDF Import & Integrity Check:</strong> Device PDF picker validated via <code>PdfRenderer</code> with immediate <strong>SHA-256 hash</strong> computation.</p>
                <p>• <strong>2. Signer & Role Management:</strong> Dynamic signer classification (<code>Contratante</code>, <code>Contratado</code>, <code>Testemunha</code>) with full in-app management.</p>
                <p>• <strong>3. Drag & Drop + Resizable Fields:</strong> Managers drag and resize <strong>Signature</strong> and <strong>Initials</strong> boxes directly over technical clauses and diagrams using a 3-line tactile resize grip with smart margin locks. Coordinates are stored as normalized relative values (<code>0.0</code> to <code>1.0</code>), preserving exact placement across any screen size.</p>
                <p>• <strong>4. Idempotent Dispatch:</strong> Full review screen with <code>dispatchIdempotencyKey</code> protection preventing duplicate requests.</p>

                <div class="clear" style="margin-bottom: 15px;"></div>

                <img src="../static/assets/AssinaJa/AssinaJa_Documento_Assinado.png" class="img-float-right" alt="Signed Technical Document with SHA-256 Hash and Protocol">

                <p><strong>Native Forensic Stamping Engine & Audit Manifest:</strong></p>
                <p>• <strong>Smart Automated Stamp:</strong> Upon capturing the handwritten signature on Canvas, the native engine (<code>PdfDocument</code> + <code>Canvas</code>) stamps the actual PDF file while automatically injecting <strong>CPF, timestamp, and SHA-256 hash</strong>—eliminating manual input errors.</p>
                <p>• <strong>Versioning & Final Manifest:</strong> Full version tracking (<code>v1</code>, <code>v2</code>...), automatic generation of an appended <strong>Signature Manifest & Audit Trail page</strong> once all signers complete, fullscreen <em>pinch-to-zoom</em> viewer, and 1-tap export to Android Downloads.</p>

                <div class="clear" style="margin-bottom: 15px;"></div>

                <p><strong>Mobile Engineering Challenges Overcome:</strong></p>
                <p>• <strong>Native PDF Rendering without WebViews:</strong> Direct use of Android's <code>PdfRenderer</code> and <code>PdfDocument</code> APIs for crisp multi-page technical document rendering without DPI loss.</p>
                <p>• <strong>Edge-to-Edge & WindowInsets in Jetpack Compose:</strong> Fine-tuned bottom bar spacing in the fullscreen PDF viewer to prevent overlaps with Android's system navigation gesture bar.</p>
                <p>• <strong>Scalable Architecture (Offline-First → API-Ready):</strong> Structured local persistence with <strong>Room (SQLite)</strong>, <strong>MVVM + Repository Pattern</strong>, and Retrofit interfaces ready for seamless cloud REST API integration without touching the UI layer.</p>
            `
        }
    },

    'gastocerto': {
        image: "../static/assets/GastoCerto/GastoCerto_Mobile.jpg",
        video: null,
        animation: null,

        pt: {
            title: "GastoCerto — Gestão Inteligente de Despensa, Mercado & Nutrição com IA",
            subtitle: "🛒 PWA Mobile-First • Java 21 & Spring Boot 3 • React (Vite) • Google Gemini AI (RAG) • QR Code NFC-e SEFAZ • OCI",
            technologies: "Java 21, Spring Boot 3, Spring Security (JWT + Google Sign-In), Spring Data JPA, Multi-tenancy, MySQL 8, React (Vite) Mobile-First PWA, Google Gemini Flash (RAG & Visão/Áudio), Web Speech API, Leitor QR Code NFC-e (SEFAZ-SP), Nginx, systemd, Oracle Cloud (OCI)",
            year: "2026",
            description: `
                <p><strong>Resumo do Projeto & Dor do Mercado:</strong> Ir ao supermercado sem saber exatamente o que falta em casa gera compras por impulso, itens duplicados, desperdício de alimentos vencidos na geladeira e estouro do orçamento familiar. O <strong>GastoCerto</strong> foi criado com o propósito de revolucionar a rotina doméstica sob um lema claro: <em>"Você só vai ao mercado para gastar exatamente o necessário, sem desperdício de tempo nem de dinheiro"</em>. Combinando uma experiência <strong>Mobile-First PWA</strong> (com cara de app nativo e navegação Scaffold), backend corporativo em <strong>Java 21 + Spring Boot 3</strong> e <strong>Google Gemini AI</strong>, a plataforma integra controle de despensa, lista automática de compras, leitura de cupom fiscal da SEFAZ e consultoria nutricional inteligente.</p>

                <p><strong>URL em Produção:</strong> <a href="https://dalzam.com.br/gastocerto/" target="_blank" style="color: #38bdf8; text-decoration: underline; font-weight: 700;">dalzam.com.br/gastocerto</a></p>

                <p><strong>Principais Funcionalidades & Experiência Mobile-First:</strong></p>

                <p><strong>Modo Casa vs. Modo Mercado (Operação Contextual):</strong> Ao abrir o aplicativo, o usuário escolhe instantaneamente onde está:</p>
                <p>• <strong>Modo Casa (Despensa & Geladeira):</strong> Controle de estoque segmentado por ambiente (Geladeira, Armários e Limpeza), alertas proativos de itens parados há mais de 60 dias e cadastro sem atrito por <strong>Áudio (Web Speech API)</strong> ou <strong>Fotos</strong> processadas pelo <strong>Google Gemini Flash</strong> com técnica de <strong>Ancoragem (RAG)</strong> — injetando o catálogo do usuário no prompt para evitar duplicidades e passando sempre por uma tela de revisão antes de salvar.</p>
                <p>• <strong>Modo Mercado (Lista Automática & Cupom Fiscal):</strong> Algoritmo inteligente que puxa automaticamente itens zerados ou abaixo de 30% da meta, estima o gasto total pelo preço médio histórico, permite <strong>exportar a lista em PDF para uso offline</strong> (plano B sem sinal no mercado) e oferece <strong>leitor de QR Code de Cupom Fiscal (NFC-e SEFAZ-SP)</strong> com tratamento preciso de produtos vendidos por <strong>KG vs. Unidade</strong>, atualizando todo o estoque doméstico em segundos.</p>

                <div class="clear" style="margin-bottom: 15px;"></div>

                <img src="../static/assets/GastoCerto/GastoCerto_Financas.jpg" class="img-float-right" alt="GastoCerto - Painel de Gestão Financeira e Comparativo de Mercados">

                <p><strong>Inteligência Financeira & Comparativo entre Mercados:</strong> Cada cupom escaneado alimenta o histórico de preços (<code>price_history</code>) por estabelecimento, entregando ao usuário total gasto no ciclo (15 ou 30 dias), ticket médio real, ranking de onde mais gastou e radar de ofertas para economizar nas próximas idas ao mercado.</p>

                <div class="clear" style="margin-bottom: 15px;"></div>

                <img src="../static/assets/GastoCerto/GastoCerto_Calorias.jpg" class="img-float-left" alt="GastoCerto - Balanço Calórico e Análise Nutricional da Despensa">

                <p><strong>Balanço Calórico & Reeducação Alimentar:</strong> Além da economia financeira, o GastoCerto acompanha o perfil nutricional real da despensa — somando as calorias disponíveis no estoque, calculando a média diária familiar, destacando itens mais calóricos e sinalizando produtos com selo de alto açúcar.</p>

                <div class="clear" style="margin-bottom: 15px;"></div>

                <img src="../static/assets/GastoCerto/GastoCerto_IA.jpg" class="img-float-right" alt="GastoCerto - Consultoria Nutricional com IA Gemini para Troca de Alimentos">

                <p><strong>Consultoria Nutricional & Chef Inteligente com Google Gemini AI:</strong> A partir dos itens reais disponíveis na casa do usuário, a IA gera um parecer metabólico personalizado, sugere trocas inteligentes de alimentos ultraprocessados por opções menos calóricas com justificativa nutricional e propõe receitas práticas utilizando ingredientes que já estão na geladeira.</p>

                <div class="clear" style="margin-bottom: 15px;"></div>

                <p><strong>Arquitetura, Segurança Multi-Tenant & Infraestrutura na OCI:</strong></p>
                <p>• <strong>Isolamento Multi-Tenant & Autenticação:</strong> Login integrado via <strong>Google Sign-In (Firebase Auth)</strong> aliado a <strong>JWT</strong> no backend Spring Boot, garantindo isolamento absoluto dos estoques, históricos e finanças de cada família no <strong>MySQL 8</strong>.</p>
                <p>• <strong>Produção Isolada na Oracle Cloud (OCI):</strong> Implantado em servidor Ubuntu na OCI em coexistência limpa com outras aplicações corporativas (como Meu Bolso e Reforma Já), rodando em porta dedicada (<code>:8082</code> via <code>systemd</code>), banco isolado (<code>gastocerto_db</code>), terminação SSL Let's Encrypt via <strong>Nginx Reverse Proxy</strong> (<code>/gastocerto/</code>) e monitorado 24/7 pelo <strong>NOC Prometheus + Grafana</strong>.</p>

                <p><strong>Links Oficiais do Projeto:</strong></p>
                <p>• <strong>Repositório no GitHub:</strong> <a href="https://github.com/zambonib/gastocerto" target="_blank" style="color: #39ff14; text-decoration: underline; font-weight: 600;">github.com/zambonib/gastocerto</a></p>
                <p>• <strong>Aplicação em Produção:</strong> <a href="https://dalzam.com.br/gastocerto/" target="_blank" style="color: #38bdf8; text-decoration: underline; font-weight: 600;">dalzam.com.br/gastocerto</a></p>
            `
        },

        en: {
            title: "GastoCerto — Smart Pantry, Grocery & Nutrition Management with AI",
            subtitle: "🛒 Mobile-First PWA • Java 21 & Spring Boot 3 • React (Vite) • Google Gemini AI (RAG) • SEFAZ NFC-e QR Code • OCI",
            technologies: "Java 21, Spring Boot 3, Spring Security (JWT + Google Sign-In), Spring Data JPA, Multi-tenancy, MySQL 8, React (Vite) Mobile-First PWA, Google Gemini Flash (RAG & Vision/Audio), Web Speech API, SEFAZ-SP NFC-e QR Code Parser, Nginx, systemd, Oracle Cloud (OCI)",
            year: "2026",
            description: `
                <p><strong>Project Overview & Market Pain:</strong> Going to the grocery store without real visibility into home inventory leads to impulse buying, duplicate items, expired food waste, and blown household budgets. <strong>GastoCerto</strong> was built around a clear mission: <em>"Go to the supermarket only to buy exactly what you need—no wasted time, no wasted money."</em> Blending a native-feeling <strong>Mobile-First PWA</strong>, a robust <strong>Java 21 + Spring Boot 3</strong> backend, and <strong>Google Gemini AI</strong>, it unifies home pantry inventory, automated shopping lists, SEFAZ fiscal receipt scanning, and AI nutritional consulting.</p>

                <p><strong>Production URL:</strong> <a href="https://dalzam.com.br/gastocerto/" target="_blank" style="color: #38bdf8; text-decoration: underline; font-weight: 700;">dalzam.com.br/gastocerto</a></p>

                <p><strong>Core Features & Mobile-First Experience:</strong></p>

                <p><strong>Home Mode vs. Market Mode (Context-Aware Operation):</strong></p>
                <p>• <strong>Home Mode (Pantry & Fridge):</strong> Location-based inventory (Fridge, Pantry, Cleaning), 60-day stale item alerts, and frictionless item logging via <strong>Voice (Web Speech API)</strong> or <strong>Photos</strong> powered by <strong>Google Gemini Flash</strong> with <strong>Context Anchoring (RAG)</strong>—injecting the user's existing catalog into the prompt to prevent duplicate entries, with a confirmation screen before persisting.</p>
                <p>• <strong>Market Mode (Smart List & Fiscal Receipt Scanner):</strong> Automatically builds shopping lists from depleted or low-stock (<30%) items, forecasts total spend from historical average prices, supports <strong>offline PDF export</strong> for supermarkets with poor signal, and parses <strong>SEFAZ-SP NFC-e QR Codes</strong> (accurately handling weight-based KG vs. unit items) to restock home inventory in seconds.</p>

                <div class="clear" style="margin-bottom: 15px;"></div>

                <img src="../static/assets/GastoCerto/GastoCerto_Financas.jpg" class="img-float-right" alt="GastoCerto - Financial Analytics and Supermarket Price Comparison">

                <p><strong>Spend Analytics & Supermarket Price Comparison:</strong> Every scanned receipt feeds a per-store <code>price_history</code>, providing cycle spend totals (15 or 30 days), real average ticket, top-spend supermarket rankings, and deal radar insights.</p>

                <div class="clear" style="margin-bottom: 15px;"></div>

                <img src="../static/assets/GastoCerto/GastoCerto_Calorias.jpg" class="img-float-left" alt="GastoCerto - Caloric Balance and Pantry Nutrition Analytics">

                <p><strong>Caloric Balance & Nutritional Insights:</strong> Tracks total available pantry calories, daily household caloric averages, highest-calorie stock items, and high-sugar badges to support healthier eating habits alongside financial savings.</p>

                <div class="clear" style="margin-bottom: 15px;"></div>

                <img src="../static/assets/GastoCerto/GastoCerto_IA.jpg" class="img-float-right" alt="GastoCerto - AI Nutrition Consulting with Google Gemini">

                <p><strong>AI Nutrition Consulting & Smart Chef (Google Gemini):</strong> Analyzes the household's real pantry stock to deliver personalized metabolic feedback, healthier low-calorie swaps with nutritional justification, and practical meal suggestions using ingredients already on hand.</p>

                <div class="clear" style="margin-bottom: 15px;"></div>

                <p><strong>Architecture, Multi-Tenant Security & OCI Production Infrastructure:</strong></p>
                <p>• <strong>Multi-Tenant Isolation & Auth:</strong> <strong>Google Sign-In (Firebase Auth)</strong> integrated with <strong>Spring Security JWT</strong>, enforcing strict per-household data isolation in <strong>MySQL 8</strong>.</p>
                <p>• <strong>Isolated Production on Oracle Cloud (OCI):</strong> Deployed on an Ubuntu OCI server coexisting cleanly with Meu Bolso and Reforma Já on a dedicated API port (<code>:8082</code> via <code>systemd</code>), isolated database (<code>gastocerto_db</code>), SSL Let's Encrypt via <strong>Nginx Reverse Proxy</strong> (<code>/gastocerto/</code>), and monitored 24/7 by our <strong>Prometheus + Grafana NOC</strong>.</p>

                <p><strong>Official Project Links:</strong></p>
                <p>• <strong>GitHub Repository:</strong> <a href="https://github.com/zambonib/gastocerto" target="_blank" style="color: #39ff14; text-decoration: underline; font-weight: 600;">github.com/zambonib/gastocerto</a></p>
                <p>• <strong>Production URL:</strong> <a href="https://dalzam.com.br/gastocerto/" target="_blank" style="color: #38bdf8; text-decoration: underline; font-weight: 600;">dalzam.com.br/gastocerto</a></p>
            `
        }
    }
};

/* ======================================================= */
/* MOTOR DE TRADUÇÃO DA PÁGINA                             */
/* ======================================================= */
function changeLanguage(lang) {
    // 1. Atualiza visual das bandeiras
    const flags = document.querySelectorAll('.flag-btn');
    flags.forEach(flag => {
        flag.classList.remove('active-lang');
        if (flag.id === `flag-${lang}`) {
            flag.classList.add('active-lang');
        }
    });

    // 2. Traduz HTML estático (labels, botões, rodapé)
    const elementsToTranslate = document.querySelectorAll('[data-i18n]');
    elementsToTranslate.forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (staticTranslations[lang] && staticTranslations[lang][key]) {
            element.innerHTML = staticTranslations[lang][key];
        }
    });

    // 3. Traduz o conteúdo dinâmico do projeto aberto
    const params = new URLSearchParams(window.location.search);
    const projectId = params.get('id');
    
    if (projectId && projectsDB[projectId]) {
        const projectData = projectsDB[projectId];
        const langData = projectData[lang] || projectData['pt']; // Fallback para PT

        document.getElementById('p-title').innerText = langData.title;
        document.getElementById('p-subtitle').innerText = langData.subtitle;
        document.getElementById('p-desc').innerHTML = langData.description;
        document.getElementById('p-tech').innerText = langData.technologies;
        document.getElementById('p-year').innerText = langData.year;
        document.title = `${langData.title} - Bruno Zamboni`;
    } else {
        // Se a pessoa trocar o idioma estando na tela de "Projeto não encontrado"
        const container = document.getElementById('project-container');
        if (container && container.querySelector('h1')) {
            container.innerHTML = `
                <h1 style="color:red; text-align:center">${staticTranslations[lang]["not_found"]}</h1>
                <div style="text-align:center; margin-top:20px;">
                <a href="../index.html" class="btn-back-link">${staticTranslations[lang]["back_start"]}</a>
                </div>
            `;
        }
    }

    // 4. Salva a preferência
    localStorage.setItem('preferredLanguage', lang);
}


/* ======================================================= */
/* LÓGICA DE CARREGAMENTO INICIAL DA PÁGINA                */
/* ======================================================= */

document.addEventListener('DOMContentLoaded', () => {
    
    // Identifica o idioma salvo ou usa PT como padrão
    const savedLang = localStorage.getItem('preferredLanguage') || 'pt';

    const params = new URLSearchParams(window.location.search);
    const projectId = params.get('id');
    const projectData = projectsDB[projectId];

    if (projectData) {
        // Carrega imagens e vídeos (que não dependem do idioma)
        const imgEl = document.getElementById('p-img');
        const videoEl = document.getElementById('p-video');

        if (projectData.video) {
            imgEl.style.display = 'none';
            videoEl.style.display = 'block';
            videoEl.src = projectData.video;
            
            videoEl.muted = true; 
            videoEl.currentTime = 0;
            videoEl.play().catch(e => console.log("Autoplay bloqueado"));
        } else {
            videoEl.style.display = 'none';
            videoEl.pause();
            videoEl.src = "";
            imgEl.style.display = 'block';
            imgEl.src = projectData.image;
        }

        const animSection = document.getElementById('animation-section');
        const animVideo = document.getElementById('p-animation-video');

        if (projectData.animation) {
            animSection.style.display = 'block';
            animVideo.src = projectData.animation;
        } else {
            animSection.style.display = 'none';
            animVideo.pause();
            animVideo.src = "";
        }

    } else {
        // Trata erro de projeto não encontrado no idioma correto
        document.getElementById('project-container').innerHTML = `
            <h1 style="color:red; text-align:center">${staticTranslations[savedLang]["not_found"]}</h1>
            <div style="text-align:center; margin-top:20px;">
            <a href="../index.html" class="btn-back-link">${staticTranslations[savedLang]["back_start"]}</a>
            </div>
        `;
    }

    // Aplica o idioma inicial (Isso preencherá os textos do projeto e o HTML)
    changeLanguage(savedLang);
});