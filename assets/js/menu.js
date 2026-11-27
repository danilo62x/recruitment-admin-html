/* ===== Menu structure — RecrutaPanel ATS ===== */
(function (global) {
  global.MENU_SECTIONS = [
    {
      title: 'Principal',
      items: [
        { label: 'Dashboard', icon: 'dashboard', href: 'dashboard.html' },
      ],
    },
    {
      title: 'Recrutamento',
      items: [
        { label: 'Vagas', icon: 'tag', href: 'vagas.html' },
        { label: 'Candidatos', icon: 'users', href: 'candidatos.html' },
        { label: 'Candidaturas', icon: 'forms', href: 'candidaturas.html' },
        { label: 'Empresas', icon: 'package', href: 'empresas.html' },
      ],
    },
    {
      title: 'Comunicação',
      items: [
        { label: 'Caixa de entrada', icon: 'mail', href: 'inbox.html', badge: '3' },
      ],
    },
    {
      title: 'Relatórios',
      items: [
        { label: 'Análises', icon: 'chart', href: 'charts.html' },
      ],
    },
    {
      title: 'Conta',
      items: [
        { label: 'Perfil', icon: 'user', href: 'profile.html' },
        { label: 'Configurações', icon: 'settings', href: 'settings.html' },
      ],
    },
  ];
})(window);
