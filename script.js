// ============================================
// BELLA STUDIO - SALÃO DE BELEZA
// INTERATIVIDADE COMPLETA
// CORES: Rosa, Bege e Dourado
// ============================================

// ============================================
// 1. CONTROLE DE FONTE (ZOOM)
// ============================================
let tamanhoFonte = 16;

// Aumentar fonte
document.getElementById('btnAumentarFonte').addEventListener('click', function() {
  if (tamanhoFonte < 30) {
    tamanhoFonte += 2;
    document.documentElement.style.fontSize = tamanhoFonte + 'px';
    localStorage.setItem('bella-font-size', tamanhoFonte);
  }
});

// Diminuir fonte
document.getElementById('btnDiminuirFonte').addEventListener('click', function() {
  if (tamanhoFonte > 10) {
    tamanhoFonte -= 2;
    document.documentElement.style.fontSize = tamanhoFonte + 'px';
    localStorage.setItem('bella-font-size', tamanhoFonte);
  }
});

// ============================================
// 2. CARREGAR TAMANHO DE FONTE SALVO
// ============================================
function carregarFonteSalva() {
  const fonteSalva = localStorage.getItem('bella-font-size');
  if (fonteSalva) {
    tamanhoFonte = parseInt(fonteSalva);
    document.documentElement.style.fontSize = tamanhoFonte + 'px';
  }
}

// ============================================
// 3. ALTERNAR TEMA (Modo Claro/Escuro)
// ============================================
let temaEscuro = false;

function alternarTema() {
  temaEscuro = !temaEscuro;
  document.body.classList.toggle('dark-mode', temaEscuro);
  
  const btnTema = document.getElementById('btnTema');
  if (temaEscuro) {
    btnTema.textContent = '☀️ Modo Claro';
    btnTema.style.background = 'rgba(212, 175, 55, 0.3)';
  } else {
    btnTema.textContent = '🌙 Modo Escuro';
    btnTema.style.background = 'rgba(255,255,255,0.08)';
  }
  
  localStorage.setItem('bella-theme', temaEscuro ? 'dark' : 'light');
}

document.getElementById('btnTema').addEventListener('click', alternarTema);

// ============================================
// 4. CARREGAR TEMA SALVO
// ============================================
function carregarTemaSalvo() {
  const temaSalvo = localStorage.getItem('bella-theme');
  const btnTema = document.getElementById('btnTema');
  
  if (temaSalvo === 'dark') {
    temaEscuro = true;
    document.body.classList.add('dark-mode');
    btnTema.textContent = '☀️ Modo Claro';
    btnTema.style.background = 'rgba(212, 175, 55, 0.3)';
  } else if (temaSalvo === 'light') {
    temaEscuro = false;
    document.body.classList.remove('dark-mode');
    btnTema.textContent = '🌙 Modo Escuro';
    btnTema.style.background = 'rgba(255,255,255,0.08)';
  } else {
    // Verifica preferência do sistema
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      temaEscuro = true;
      document.body.classList.add('dark-mode');
      btnTema.textContent = '☀️ Modo Claro';
      btnTema.style.background = 'rgba(212, 175, 55, 0.3)';
      localStorage.setItem('bella-theme', 'dark');
    }
  }
}

// ============================================
// 5. SIMULADOR DE ORÇAMENTO
// ============================================
document.getElementById('btnCalcular').addEventListener('click', function() {
  const servico = document.getElementById('servico').value;
  const resultadoDiv = document.getElementById('resultado');
  const texto = document.getElementById('textoResultado');

  // Validação
  if (!servico) {
    texto.innerHTML = '⚠️ Por favor, selecione um serviço.';
    resultadoDiv.classList.remove('hidden');
    resultadoDiv.style.borderLeftColor = '#D4AF37';
    return;
  }

  // Dados dos serviços
  let valor, descricao, duracao, detalhes, icone;

  switch(servico) {
    case 'cabelo':
      valor = 120;
      descricao = 'Corte + Tratamento Capilar';
      duracao = '1h - 1h30';
      detalhes = 'Inclui corte moderno, hidratação intensa e finalização';
      icone = '💇‍♀️';
      break;
    case 'unhas':
      valor = 80;
      descricao = 'Manicure & Pedicure Completo';
      duracao = '1h - 1h30';
      detalhes = 'Esmaltação, cutilagem, hidratação e cuidados com as mãos';
      icone = '💅';
      break;
    case 'maquiagem':
      valor = 180;
      descricao = 'Maquiagem Social';
      duracao = '1h - 1h30';
      detalhes = 'Maquiagem personalizada para eventos, festas e ocasiões especiais';
      icone = '💄';
      break;
    case 'noiva':
      valor = 350;
      descricao = 'Maquiagem para Noiva';
      duracao = '2h - 2h30';
      detalhes = 'Maquiagem completa com teste, produtos de alta duração e finalização impecável';
      icone = '💍';
      break;
    case 'estetica':
      valor = 150;
      descricao = 'Limpeza de Pele + Massagem Facial';
      duracao = '1h - 1h30';
      detalhes = 'Limpeza profunda, esfoliação, máscara facial e massagem relaxante';
      icone = '✨';
      break;
    case 'completo':
      valor = 500;
      descricao = 'Pacote Completo de Beleza';
      duracao = '4h - 5h';
      detalhes = 'Cabelo + Manicure + Maquiagem + Estética - Transformação completa!';
      icone = '🌟';
      break;
    default:
      valor = 0;
      descricao = 'Serviço não encontrado';
      duracao = '-';
      detalhes = 'Consulte-nos para mais informações';
      icone = '💜';
  }

  // Formatação do valor
  const valorFormatado = valor.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });

  // Reset border
  resultadoDiv.style.borderLeftColor = '#D4AF37';

  // Exibir resultado
  texto.innerHTML = `
    <div style="display: grid; gap: 10px; margin: 10px 0;">
      <div style="display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid rgba(212,175,55,0.15);">
        <span style="color: #666;">${icone} Serviço</span>
        <strong style="color: #D4AF37;">${descricao}</strong>
      </div>
      <div style="display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid rgba(212,175,55,0.15);">
        <span style="color: #666;">⏱️ Duração</span>
        <strong>${duracao}</strong>
      </div>
      <div style="display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid rgba(212,175,55,0.15);">
        <span style="color: #666;">📋 Detalhes</span>
        <span style="font-weight: 400;">${detalhes}</span>
      </div>
      <div style="font-size: 1.8rem; color: #D4AF37; font-weight: 700; margin: 15px 0 10px; text-align: center; padding: 15px; background: rgba(212,175,55,0.08); border-radius: 12px; border: 2px dashed rgba(212,175,55,0.2);">
        💎 ${valorFormatado}
      </div>
    </div>
  `;
  resultadoDiv.classList.remove('hidden');
  
  // Scroll suave até o resultado
  setTimeout(() => {
    resultadoDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, 100);
});

// ============================================
// 6. CALCULAR COM ENTER
// ============================================
document.getElementById('servico').addEventListener('keypress', function(e) {
  if (e.key === 'Enter') {
    e.preventDefault();
    document.getElementById('btnCalcular').click();
  }
});

// ============================================
// 7. BOTÕES WHATSAPP E INSTAGRAM
// ============================================
document.addEventListener('DOMContentLoaded', function() {
  // WhatsApp - Botão principal
  const whatsappBtn = document.querySelector('.btn-whatsapp');
  if (whatsappBtn) {
    whatsappBtn.addEventListener('click', function(e) {
      e.preventDefault();
      const telefone = '5554999999999'; // Substitua pelo número real
      const mensagem = 'Olá! Gostaria de agendar um horário no Bella Studio 💜✨';
      window.open(`https://wa.me/${telefone}?text=${encodeURIComponent(mensagem)}`, '_blank');
    });
  }

  // Instagram - Botão principal
  const instagramBtn = document.querySelector('.btn-instagram');
  if (instagramBtn) {
    instagramBtn.addEventListener('click', function(e) {
      e.preventDefault();
      window.open('https://instagram.com/bellastudio', '_blank');
    });
  }

  // WhatsApp - Rodapé
  const footerWhatsapp = document.querySelector('.social-link[aria-label="WhatsApp"]');
  if (footerWhatsapp) {
    footerWhatsapp.addEventListener('click', function(e) {
      e.preventDefault();
      const telefone = '5554999999999';
      window.open(`https://wa.me/${telefone}`, '_blank');
    });
  }

  // Instagram - Rodapé
  const footerInstagram = document.querySelector('.social-link[aria-label="Instagram"]');
  if (footerInstagram) {
    footerInstagram.addEventListener('click', function(e) {
      e.preventDefault();
      window.open('https://instagram.com/bellastudio', '_blank');
    });
  }
});

// ============================================
// 8. ANIMAÇÃO DE ENTRADA DOS CARDS
// ============================================
function animarCards() {
  const cards = document.querySelectorAll('.card, .game-card');
  
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, 150 * index);
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  cards.forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(40px)';
    card.style.transition = 'all 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
    setTimeout(() => {
      observer.observe(card);
    }, 100 * index);
  });
}

// ============================================
// 9. BOTÃO DE VOLTA AO TOPO
// ============================================
function criarBotaoTopo() {
  const btnTopo = document.createElement('button');
  btnTopo.innerHTML = '↑';
  btnTopo.setAttribute('aria-label', 'Voltar ao topo');
  btnTopo.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    background: linear-gradient(135deg, #E8436E, #D4AF37);
    color: white;
    border: none;
    border-radius: 50%;
    width: 54px;
    height: 54px;
    font-size: 26px;
    cursor: pointer;
    box-shadow: 0 4px 24px rgba(212, 175, 55, 0.4);
    transition: all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
    opacity: 0;
    transform: scale(0.8);
    z-index: 999;
    font-weight: bold;
  `;

  btnTopo.addEventListener('mouseenter', () => {
    btnTopo.style.transform = 'scale(1.12)';
    btnTopo.style.boxShadow = '0 6px 32px rgba(212, 175, 55, 0.6)';
  });

  btnTopo.addEventListener('mouseleave', () => {
    btnTopo.style.transform = 'scale(1)';
    btnTopo.style.boxShadow = '0 4px 24px rgba(212, 175, 55, 0.4)';
  });

  btnTopo.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  document.body.appendChild(btnTopo);

  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      btnTopo.style.opacity = '1';
      btnTopo.style.transform = 'scale(1)';
    } else {
      btnTopo.style.opacity = '0';
      btnTopo.style.transform = 'scale(0.8)';
    }
  });

  return btnTopo;
}

// ============================================
// 10. ATUALIZAR ESTILO DO BOTÃO DE TEMA
// ============================================
function atualizarEstiloBotaoTema() {
  const btnTema = document.getElementById('btnTema');
  if (document.body.classList.contains('dark-mode')) {
    btnTema.style.background = 'rgba(212, 175, 55, 0.3)';
    btnTema.style.borderColor = 'rgba(212, 175, 55, 0.3)';
  } else {
    btnTema.style.background = 'rgba(255,255,255,0.08)';
    btnTema.style.borderColor = 'rgba(255,255,255,0.15)';
  }
}

// ============================================
// 11. ADAPTAR PARA TELAS PEQUENAS
// ============================================
window.addEventListener('resize', function() {
  const btnTopo = document.querySelector('button[aria-label="Voltar ao topo"]');
  if (window.innerWidth < 480 && btnTopo) {
    btnTopo.style.width = '44px';
    btnTopo.style.height = '44px';
    btnTopo.style.fontSize = '20px';
    btnTopo.style.bottom = '20px';
    btnTopo.style.right = '20px';
  } else if (btnTopo) {
    btnTopo.style.width = '54px';
    btnTopo.style.height = '54px';
    btnTopo.style.fontSize = '26px';
    btnTopo.style.bottom = '30px';
    btnTopo.style.right = '30px';
  }
});

// ============================================
// 12. META TAGS PARA COMPARTILHAMENTO
// ============================================
document.addEventListener('DOMContentLoaded', function() {
  const metaTags = {
    'og:title': 'Bella Studio - Salão de Beleza & Estética',
    'og:description': 'Transformando beleza, elevando autoestima. Salão de beleza com atendimento personalizado e produtos naturais.',
    'og:type': 'website',
    'og:url': window.location.href,
    'theme-color': '#E8436E'
  };

  Object.entries(metaTags).forEach(([property, content]) => {
    let meta = document.querySelector(`meta[property="${property}"]`);
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('property', property);
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', content);
  });
});

// ============================================
// 13. INICIALIZAÇÃO
// ============================================
document.addEventListener('DOMContentLoaded', function() {
  carregarFonteSalva();
  carregarTemaSalvo();
  animarCards();
  criarBotaoTopo();
  atualizarEstiloBotaoTema();
  
  // Observa mudanças no tema para atualizar o botão
  const observerTema = new MutationObserver(function() {
    atualizarEstiloBotaoTema();
  });
  observerTema.observe(document.body, {
    attributes: true,
    attributeFilter: ['class']
  });

  console.log('💄 BELLA STUDIO');
  console.log('✦ Transformando beleza, elevando autoestima');
  console.log('📍 Rua das Flores, 123 - Centro');
  console.log('💅 Salão de Beleza & Estética');
  console.log('🌈 Cores: Rosa, Bege e Dourado ✨');
  console.log('🌓 Tema atual:', document.body.classList.contains('dark-mode') ? 'Escuro' : 'Claro');
  console.log('🔤 Tamanho da fonte:', tamanhoFonte + 'px');
});

// ============================================
// 14. PREVENIR ERROS
// ============================================
document.addEventListener('DOMContentLoaded', function() {
  const elementos = ['btnAumentarFonte', 'btnDiminuirFonte', 'btnTema', 'btnCalcular', 'servico'];
  elementos.forEach(id => {
    if (!document.getElementById(id)) {
      console.warn(`⚠️ Elemento "${id}" não encontrado no DOM`);
    }
  });
});

console.log('✅ Bella Studio carregado com sucesso!');
console.log('💖 Feito com amor e dedicação para você! ✨');