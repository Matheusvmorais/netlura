// ===== DARK/LIGHT MODE TOGGLE =====

// Seleciona o botão de toggle e o elemento html
const themeToggle = document.getElementById('theme-toggle');
const htmlElement = document.documentElement;

// Define o tema padrão como 'dark'
const DEFAULT_THEME = 'dark';

/**
 * Inicializa o tema na primeira carga
 * Verifica se há preferência salva no localStorage
 * Caso contrário, usa a preferência do sistema ou o padrão (dark)
 */
function initializeTheme() {
  // Tenta obter o tema salvo no localStorage
  const savedTheme = localStorage.getItem('theme');
  
  if (savedTheme) {
    // Se há tema salvo, usa ele
    setTheme(savedTheme);
  } else {
    // Se não há tema salvo, verifica a preferência do sistema
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initialTheme = prefersDark ? 'dark' : 'light';
    setTheme(initialTheme);
  }
}

/**
 * Define o tema aplicado
 * @param {string} theme - O tema a ser aplicado ('dark' ou 'light')
 */
function setTheme(theme) {
  // Aplica o tema no atributo data-theme do HTML
  htmlElement.setAttribute('data-theme', theme);
  
  // Salva a preferência no localStorage para próximas visitas
  localStorage.setItem('theme', theme);
}

/**
 * Alterna entre os temas (dark <-> light)
 */
function toggleTheme() {
  // Obtém o tema atual
  const currentTheme = htmlElement.getAttribute('data-theme');
  
  // Define o novo tema (o oposto do atual)
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  
  // Aplica o novo tema
  setTheme(newTheme);
}

// Adiciona listener ao botão de toggle
themeToggle.addEventListener('click', toggleTheme);

// Inicializa o tema na primeira carga da página
initializeTheme();

// ===== PERFIL ATIVO (localStorage) =====

/**
 * Armazena os dados do perfil ativo no localStorage
 * @param {string} name - Nome do perfil
 * @param {string} imageSrc - Caminho da imagem do perfil
 */
function setActiveProfile(name, imageSrc) {
  // Cria um objeto com os dados do perfil
  const profileData = {
    name: name,
    image: imageSrc,
    selectedAt: new Date().toISOString()
  };
  
  // Armazena o perfil no localStorage em formato JSON
  localStorage.setItem('activeProfile', JSON.stringify(profileData));
  
  // Log para debug (opcional)
  console.log('Perfil ativo armazenado:', profileData);
}

/**
 * Obtém os dados do perfil ativo do localStorage
 * @returns {Object|null} Dados do perfil ou null se não existir
 */
function getActiveProfile() {
  // Obtém o perfil do localStorage
  const profileData = localStorage.getItem('activeProfile');
  
  // Se existir dados, retorna em formato de objeto
  if (profileData) {
    return JSON.parse(profileData);
  }
  
  // Se não existir, retorna null
  return null;
}

/**
 * Inicializa os listeners nos links dos perfis
 */
function initializeProfileLinks() {
  // Seleciona todos os links de perfil
  const profileLinks = document.querySelectorAll('.profile-link');
  
  // Para cada link de perfil
  profileLinks.forEach(link => {
    // Adiciona um listener ao clique
    link.addEventListener('click', function(event) {
      // Obtém a figura dentro do link
      const figure = this.querySelector('figure');
      
      // Obtém a imagem
      const img = figure.querySelector('img');
      
      // Obtém a legenda (figcaption)
      const caption = figure.querySelector('figcaption');
      
      // Extrai o nome do perfil da legenda
      const profileName = caption.textContent.trim();
      
      // Extrai o caminho da imagem
      const imageSrc = img.src;
      
      // Armazena o perfil ativo
      setActiveProfile(profileName, imageSrc);
    });
  });
}

// Inicializa os links de perfil quando o DOM está pronto
if (document.readyState === 'loading') {
  // Se o DOM ainda não foi carregado
  document.addEventListener('DOMContentLoaded', initializeProfileLinks);
} else {
  // Se o DOM já foi carregado
  initializeProfileLinks();
}

