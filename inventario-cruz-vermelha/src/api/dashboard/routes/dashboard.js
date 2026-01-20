export default {
  routes: [
    {
      method: 'GET',
      path: '/inventario',
      handler: 'dashboard.index',
      config: {
        auth: false,  // 🔓 torna público
      },
    },
  ],
};
