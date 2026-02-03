### Fluxo do usuário (React-Native)
Será utilizada a ferramenta "android-studio" para emular a aplicação criada para mobile. Para que a emulação ocorra via "android-studio" na sua máquina, será necessário ativar a virtualização na BIOS do teu PC, é um processo sossegado, basta ver como utilizando o modelo da sua BIOS, ativar e salvar. Pode-se também emular direto no celular, basta ativar o Modo de Desenvolvedor do teu celular, conecta-lo a máquina e rodar a aplicação, deve-se atentar que cada modelo de celular tem uma forma de ativar o Desenvolvimento. Também será necessário a instalação do Java (JDK 17). Para o desenvolvimento da aplicação, a máquina de desenvolvimento estava utilizando o "Java SE Development Kit 17.0.12" (https://www.oracle.com/java/technologies/javase/jdk17-archive-downloads.html). No android studio, deve-se usar essas configurações SDK (More Actions -> SDK Manager):
- **SDK PLATFORM**: Android 13.0 ("Tiramisu") - API Level 33 - Revision 3
- **SDK TOOLS**: 
	 - Android SDK Build-Tools
	 - Android SDK Platform-Tools
	 - Android SDK Command-line Tools (latest)
	 - Android Emulator
	 - Android Emulator hypervisor driver (installer)
Além dessas configurações, deve-se criar um novo device android (More Actions -> Virtual Device Manager -> Create Virtual Device (+)), recomenda-se criar um Pixel 4 (1080 x 2280 440 dpi) e usar a API "API 30 'R'; Android 11.0".

**Deve-se adaptar** a raiz/android/local.properties para o teu user e localização do android SDK.

**Conferir** que, em raiz/src/util/https.util, o baseURL = "http://10.0.2.2:PORT_IGUAL_NODE_EXPRESS/". Exemplo da máquina de desenvolviment: baseURL: "http://10.0.2.2:8080/", assim confirmando aonde o react-native deve ir para comunicar com o node.

**Conferir** também que, o ADB esteja "funcionando", ou ao menos está como variável de ambiente. Para isso, no terminal da raiz do projeto react, escreva adb version, caso ele não reconhecer, procure por adb.exe em C:\Users\SEU_USUARIO\AppData\Local\Android\Sdk\platform-tools (para te agilizar), caso não encontre nada lá, deu algum problema ao instalar as ferramentas via android-studio. Caso tu encontre, mas o terminal não esteja reconhecendo, siga essas etapas: WIN + s -> Escreva no buscador: "variáveis de ambiente" -> Selecione "Editar as variaveis de ambiente do sistema" -> Selecione a aba "Avançado" -> No canto inferior, selecione "Variáveis de Ambiente..." -> Em "Viariáveis de usuário para SEU_USUARIO" selecione a variável Path -> Selecione "Editar..." -> Selecione "Novo" -> Escreva o equivalente ao seu (C:\Users\SEU_USUARIO\AppData\Local\Android\Sdk\platform-tools) -> Selecione "OK" -> Selecione "OK" -> Selecione "OK" -> Em um novo terminal, de preferência na raiz do projeto, escreva e confirma "adb version", caso tenha retornado, deu tudo certo.

Após todas as configurações, deve-se rodar o android emulado via "Device Manager" do "android-studio", ou conectar o celular com Desenvolvedor ativado no USB do computador.
Com o emulador rodando ou o celular conectado, deveremos, na raiz do projeto, rodar os seguintes comandos:
- **npm install**: para instalarmos todas as dependências do projeto
- **APÓS RODAR O EMULADOR, ANTES DE RODAR O PROJETO**: roda um adb devices e confirma que o device que você está emulando via android-studio está lá. 
- **npx react-native start --reset-cache** (Pra garantir que nenhum cache interfira)
- **npx react-native run-android**: rodar esse comando em um outro terminal também na raiz do projeto, enquanto o start --reset-cache está sendo executado.

### Logins
O app foi feito apenas para o usuário básico poder acompanhar as infos do paciente, então o login a ser utilizado será:
- stake_holder@domain.com senha: stake_holder123 -> Cargo: Stake Holder
Essas infos serão atualizadas via a aplicação WEB para a equipe da clínica. 


